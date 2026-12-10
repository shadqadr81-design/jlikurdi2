import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
} from "react";
import { ArrowLeft, ArrowRight, Plus, Rotate } from "./icons";
import { formatPrice, type ProductId } from "../data";

const VIEWS = [
  "/images/views/view_0.webp",
  "/images/views/view_1.webp",
  "/images/views/view_2.webp",
  "/images/views/view_3.webp",
];

const TAU = Math.PI * 2;
const STEP = Math.PI / 2;
const SPIN = TAU / 3.3;
const IDLE = 2600;
const STACKED = "(max-width: 820px), (max-aspect-ratio: 4 / 5)";

type Props = {
  cartRef: RefObject<HTMLButtonElement | null>;
  onAdd: (id: ProductId) => void;
};

type Facing = 0 | 1;

export default function ProductPanel({ cartRef, onAdd }: Props) {
  const panelRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const layers = useRef<Array<HTMLImageElement | null>>([]);
  const flights = useRef<HTMLElement[]>([]);

  const angle = useRef(0);
  const vel = useRef(0);
  const target = useRef<number | null>(null);
  const resumeAt = useRef(0);
  const dragging = useRef(false);
  const pending = useRef<{ id: number; x: number; y: number } | null>(null);
  const lastX = useRef(0);
  const lastT = useRef(0);
  const lastMove = useRef(0);

  const reduced = useRef(false);
  const readyRef = useRef(false);
  const facingRef = useRef<Facing>(0);

  const [ready, setReady] = useState(false);
  const [progress, setProgress] = useState(6);
  const [grabbing, setGrabbing] = useState(false);
  const [facing, setFacing] = useState<Facing>(0);
  const [size, setSize] = useState<"M" | "L">("M");

  const hold = useCallback(() => {
    resumeAt.current = performance.now() + IDLE;
  }, []);

  /* ---- paint the cross-faded turntable layers ---- */
  const apply = useCallback(() => {
    const a = ((angle.current % TAU) + TAU) % TAU;
    const pos = a / STEP;
    const base = Math.floor(pos) % 4;
    const frac = pos - Math.floor(pos);
    const smooth = frac * frac * (3 - 2 * frac);
    const next = (base + 1) % 4;

    layers.current.forEach((el, i) => {
      if (!el) return;
      let opacity = 0;
      let drift = 0;
      let scale = 1;

      if (i === base) {
        opacity = 1 - smooth;
        drift = -smooth * 14;
        scale = 1 + smooth * 0.012;
      } else if (i === next) {
        opacity = smooth;
        drift = (1 - smooth) * 14;
        scale = 1 + (1 - smooth) * 0.012;
      }

      el.style.opacity = opacity.toFixed(4);
      el.style.transform = `translate3d(${drift.toFixed(2)}px, 0px, 0px) scale(${scale.toFixed(4)})`;
      el.style.zIndex = i === next && smooth > 0.02 ? "2" : "1";
    });

    const dominant = ((Math.round(pos) % 4) + 4) % 4;
    const f: Facing = dominant === 0 || dominant === 1 ? 0 : 1;
    if (f !== facingRef.current) {
      facingRef.current = f;
      setFacing(f);
    }
  }, []);

  /* ---- single rAF loop ---- */
  useEffect(() => {
    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.12, Math.max(0.001, (now - last) / 1000));
      last = now;

      if (dragging.current) {
        /* pointer sets angle directly */
      } else if (target.current !== null) {
        const diff = target.current - angle.current;
        angle.current += diff * (1 - Math.exp(-5.5 * dt));
        if (Math.abs(target.current - angle.current) < 0.002) {
          angle.current = target.current;
          target.current = null;
        }
      } else if (Math.abs(vel.current) > 0.02) {
        angle.current += vel.current * dt;
        vel.current *= Math.exp(-2.6 * dt);
      } else {
        vel.current = 0;
        if (!reduced.current && now > resumeAt.current) {
          const ramp = Math.min(1, (now - resumeAt.current) / 900);
          angle.current += SPIN * dt * ramp;
        }
      }

      apply();
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [apply]);

  /* ---- readiness, progress, reduced motion ---- */
  useEffect(() => {
    const still = new URLSearchParams(window.location.search).has("still");
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const isReduced = mq.matches || still;
    reduced.current = isReduced;
    document.documentElement.classList.toggle("still", still);

    let cancelled = false;
    let p = 8;
    setProgress(8);
    const interval = window.setInterval(() => {
      p = Math.min(94, p + Math.max(2.5, (94 - p) * 0.2));
      if (!cancelled) setProgress(Math.round(p));
    }, 110);

    const decodeAll = VIEWS.map((src) => {
      const img = new Image();
      img.src = src;
      return typeof img.decode === "function"
        ? img.decode().catch(() => undefined)
        : Promise.resolve(undefined);
    });

    const finish = () => {
      if (cancelled) return;
      window.clearInterval(interval);
      setProgress(100);
      window.setTimeout(() => {
        if (cancelled) return;
        readyRef.current = true;
        resumeAt.current = performance.now() + 1200;
        setReady(true);
      }, 260);
    };

    Promise.all(decodeAll).then(() => {
      window.setTimeout(finish, isReduced ? 120 : 560);
    });
    const failsafe = window.setTimeout(finish, 2800);

    return () => {
      cancelled = true;
      window.clearInterval(interval);
      window.clearTimeout(failsafe);
    };
  }, []);

  /* ---- desktop wheel spin ---- */
  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (window.matchMedia(STACKED).matches) return;
      e.preventDefault();
      target.current = null;
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? el.clientHeight : 1;
      const raw = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      const d = raw * unit;
      vel.current = Math.max(-14, Math.min(14, vel.current + d * 0.02));
      hold();
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [hold]);

  useEffect(() => {
    return () => {
      flights.current.forEach((el) => el.remove());
      flights.current = [];
    };
  }, []);

  /* ---- drag ---- */
  const onPointerDown = (e: ReactPointerEvent<HTMLElement>) => {
    const t = e.target as HTMLElement;
    if (t.closest("button, a, input, select, textarea")) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;

    target.current = null;
    vel.current = 0;
    pending.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
    lastX.current = e.clientX;
    lastT.current = performance.now();
    lastMove.current = performance.now();

    if (e.pointerType === "mouse") {
      dragging.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      setGrabbing(true);
    }
    hold();
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    const p = pending.current;
    if (!p || p.id !== e.pointerId) return;

    const now = performance.now();
    const totalX = e.clientX - p.x;
    const totalY = e.clientY - p.y;

    if (!dragging.current) {
      if (Math.hypot(totalX, totalY) < 6) return;
      if (Math.abs(totalY) > Math.abs(totalX)) {
        pending.current = null;
        return;
      }
      dragging.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      setGrabbing(true);
      lastX.current = e.clientX;
      lastT.current = now;
    }

    const dx = e.clientX - lastX.current;
    lastX.current = e.clientX;
    const da = dx * 0.011;
    angle.current += da;

    const dt = Math.max(0.012, (now - lastT.current) / 1000);
    lastT.current = now;
    vel.current = Math.max(-14, Math.min(14, vel.current * 0.4 + (da / dt) * 0.6));
    lastMove.current = now;
    hold();
  };

  const stopDrag = () => {
    if (!dragging.current) {
      pending.current = null;
      return;
    }
    if (performance.now() - lastMove.current > 90) vel.current = 0;
    dragging.current = false;
    pending.current = null;
    setGrabbing(false);
    hold();
  };

  /* ---- views ---- */
  const glideTo = (view: "front" | "back") => {
    const base = view === "front" ? 0 : 3 * STEP;
    target.current = base + Math.round((angle.current - base) / TAU) * TAU;
    vel.current = 0;
    hold();
  };

  const stepView = (dir: 1 | -1) => {
    const base = target.current ?? Math.round(angle.current / STEP) * STEP;
    target.current = base + dir * STEP;
    vel.current = 0;
    hold();
  };

  /* ---- add to bag: snapshot flight ---- */
  const addToBag = () => {
    const btn = panelRef.current?.querySelector<HTMLButtonElement>(".bigplus");
    if (btn?.animate) {
      btn.animate(
        [
          { transform: "scale(1)" },
          { transform: "scale(.86)", offset: 0.45 },
          { transform: "scale(1)" },
        ],
        { duration: 380, easing: "cubic-bezier(.34,1.56,.64,1)" },
      );
    }

    if (!readyRef.current || reduced.current || !stageRef.current || !cartRef.current) {
      onAdd("shapik");
      return;
    }

    hold();
    const stageEl = stageRef.current;
    const cartEl = cartRef.current;
    const rect = stageEl.getBoundingClientRect();
    const cartRect = cartEl.getBoundingClientRect();
    if (!rect.width || !cartRect.width) {
      onAdd("shapik");
      return;
    }

    const diameter = Math.min(rect.width, rect.height) * 0.9;
    const discLeft = rect.left + rect.width / 2 - diameter / 2;
    const discTop = rect.top + rect.height * 0.47 - diameter / 2;
    const cx = discLeft + diameter / 2;
    const cy = discTop + diameter / 2;

    let tx = cartRect.left + cartRect.width / 2 - cx;
    let ty = cartRect.top + cartRect.height / 2 - cy;
    if (discTop + ty < 18) ty = 18 - discTop;

    const endS = Math.max(0.06, (cartRect.width * 0.75) / diameter);
    const lift = -rect.height * 0.04;

    const layer = document.createElement("div");
    layer.className = "fly-layer";
    layer.style.left = `${discLeft}px`;
    layer.style.top = `${discTop}px`;
    layer.style.width = `${diameter}px`;
    layer.style.height = `${diameter}px`;

    const yMover = document.createElement("div");
    yMover.style.cssText = "width:100%;height:100%;will-change:transform;";
    const scaler = document.createElement("div");
    scaler.style.cssText =
      "width:100%;height:100%;will-change:transform,opacity;transform-origin:50% 50%;";
    const art = document.createElement("div");
    art.className = "fly-art";
    art.style.position = "relative";
    const inner = document.createElement("div");
    inner.className = "fly-inner";
    inner.style.left = `${rect.left - discLeft}px`;
    inner.style.top = `${rect.top - discTop}px`;
    inner.style.width = `${rect.width}px`;
    inner.style.height = `${rect.height}px`;

    layers.current.forEach((source) => {
      if (!source) return;
      const img = document.createElement("img");
      img.src = source.currentSrc || source.src;
      img.alt = "";
      img.className = "stage-layer";
      img.style.opacity = source.style.opacity || "0";
      img.style.transform = source.style.transform;
      img.style.zIndex = source.style.zIndex || "1";
      inner.appendChild(img);
    });

    art.appendChild(inner);
    scaler.appendChild(art);
    yMover.appendChild(scaler);
    layer.appendChild(yMover);
    document.body.appendChild(layer);
    flights.current.push(layer);

    const common = { duration: 1150, fill: "forwards" as FillMode, easing: "linear" };

    layer.animate(
      [
        { offset: 0, transform: "translateX(0px)", easing: "linear" },
        { offset: 0.3, transform: "translateX(0px)", easing: "cubic-bezier(.5,0,.3,1)" },
        { offset: 1, transform: `translateX(${tx.toFixed(2)}px)` },
      ],
      common,
    );

    yMover.animate(
      [
        { offset: 0, transform: "translateY(0px)", easing: "linear" },
        { offset: 0.3, transform: `translateY(${lift.toFixed(2)}px)`, easing: "cubic-bezier(.2,.75,.4,1)" },
        { offset: 1, transform: `translateY(${ty.toFixed(2)}px)` },
      ],
      common,
    );

    const scalerAnim = scaler.animate(
      [
        { offset: 0, transform: "scale(1)", opacity: 1, easing: "cubic-bezier(.3,0,.2,1)" },
        { offset: 0.3, transform: "scale(.42)", opacity: 1, easing: "linear" },
        { offset: 0.82, transform: `scale(${(endS * 1.6).toFixed(4)})`, opacity: 1, easing: "cubic-bezier(.45,0,.55,1)" },
        { offset: 0.94, transform: `scale(${endS.toFixed(4)})`, opacity: 0.5 },
        { offset: 1, transform: `scale(${endS.toFixed(4)})`, opacity: 0 },
      ],
      common,
    );

    stageEl.animate(
      [
        { opacity: 1 },
        { opacity: 0.55, offset: 0.25 },
        { opacity: 1 },
      ],
      { duration: 700, easing: "ease-out" },
    );

    let landed = false;
    const land = () => {
      if (landed) return;
      landed = true;
      layer.remove();
      flights.current = flights.current.filter((f) => f !== layer);
      onAdd("shapik");
    };
    scalerAnim.finished.then(land).catch(land);
    window.setTimeout(land, 1400);
  };

  return (
    <section
      ref={panelRef}
      className={`prod${ready ? " ready" : ""}${grabbing ? " grabbing" : ""}`}
      aria-label="شاڵ و شاپک — پێشبینینی ٣٦٠ پلە"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={stopDrag}
      onPointerCancel={stopDrag}
      onLostPointerCapture={stopDrag}
      onDragStart={(e) => e.preventDefault()}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          stepView(1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          stepView(-1);
        }
      }}
    >
      <div className="panel-top" aria-hidden="true">
        <span>N07 / No. 07 — KRD</span>
        <span className="ku">هەولێر · کوردستان</span>
      </div>

      <div className="orbit-tag" aria-hidden="true">
        <span />
        360° archive view
      </div>

      <div className="stage" ref={stageRef} aria-hidden="true">
        <div className="stage-glow" />
        {VIEWS.map((src, i) => (
          <img
            key={src}
            ref={(el) => {
              layers.current[i] = el;
            }}
            className="stage-layer"
            src={src}
            srcSet={i === 0 ? undefined : `/images/views/opt_${i}.webp 640w, ${src} 512w`}
            alt=""
            draggable={false}
            decoding="async"
          />
        ))}
      </div>

      <div className={`load3d${ready ? " done" : ""}`} aria-hidden={ready}>
        <svg viewBox="0 0 44 44" role="presentation">
          <circle className="track" cx="22" cy="22" r="19" />
          <circle
            className="arc"
            cx="22"
            cy="22"
            r="19"
            style={{ strokeDashoffset: 119.4 * (1 - progress / 100) }}
          />
        </svg>
        <div className="pct">{progress}%</div>
        <div className="load-label">بارکردنی ئەرشیف</div>
      </div>

      <div className="strip" role="group" aria-label="پێشبینینی پێشەوە و پاشەوە">
        <button
          type="button"
          className={`th${facing === 0 ? " on" : ""}`}
          aria-pressed={facing === 0}
          aria-label="پێشەوەی شاڵ و شاپک"
          onClick={() => glideTo("front")}
        >
          <img src={VIEWS[0]} alt="پێشەوەی شاڵ و شاپکی کوردی" draggable={false} />
          <span className="th-no">Front · 01</span>
        </button>
        <button
          type="button"
          className={`th${facing === 1 ? " on" : ""}`}
          aria-pressed={facing === 1}
          aria-label="پاشەوەی شاڵ و شاپک"
          onClick={() => glideTo("back")}
        >
          <img src={VIEWS[3]} alt="پاشەوەی شاڵ و شاپکی کوردی" draggable={false} />
          <span className="th-no">Back · 02</span>
        </button>
        <span className="strip-dot" aria-hidden="true" />
      </div>

      <div className="info">
        <span className="pill-new" data-r>
          نوێ لە ئەرشیف
        </span>
        <h1 className="mark prod-title" data-r>
          SHAPIK
        </h1>
        <p className="prod-ku" data-r>
          شاڵ و شاپکی دەستچنراو
        </p>
        <div className="prod-coll">
          <span className="ku">هەولێر</span>
          <span className="dot" aria-hidden="true" />
          <span className="ku">کۆلێکشنی ١٩٧٤</span>
          <span className="dot" aria-hidden="true" />
          <span>Handcrafted</span>
        </div>

        <div className="sizes" role="group" aria-label="قەبارە">
          <span className="size-label">قەبارە</span>
          {(["M", "L"] as const).map((s) => (
            <button
              key={s}
              type="button"
              className={`chip${size === s ? " on" : ""}`}
              aria-pressed={size === s}
              onClick={() => setSize(s)}
              data-r
            >
              {s}
            </button>
          ))}
        </div>

        <div className="price-line">
          <span className="num">{formatPrice(245000)}</span>
          <span className="cur">دیناری عێراقی</span>
        </div>
        <div className="stock">لە ئەرشیفدا · ٧ پارچە</div>
      </div>

      <div className="arrows">
        <button
          type="button"
          className="arrow-btn"
          aria-label="بینینی پێشوو"
          onClick={() => stepView(-1)}
        >
          <ArrowLeft />
        </button>
        <button
          type="button"
          className="arrow-btn"
          aria-label="بینینی داهاتوو"
          onClick={() => stepView(1)}
        >
          <ArrowRight />
        </button>
      </div>

      <div className="drag-hint" aria-hidden="true">
        <Rotate />
        بۆ سووڕانەوە ڕایکێشە یان سووڕێنە
      </div>

      <button type="button" className="bigplus" aria-label="زیادکردن بۆ سەبەت" onClick={addToBag}>
        <Plus />
        <span className="plus-label">زیادکردن</span>
      </button>
    </section>
  );
}
