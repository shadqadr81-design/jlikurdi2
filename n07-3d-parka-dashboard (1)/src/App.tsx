import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import Header from "./components/Header";
import ProductPanel from "./components/ProductPanel";
import { BrandCard, CollectionCard, KlashCard } from "./components/Cards";
import Overlay from "./components/Overlay";
import { Check } from "./components/icons";
import {
  EMPTY_CART,
  PRODUCTS,
  cartCount,
  type Cart,
  type ProductId,
} from "./data";
import type { OverlayKind, ToastState } from "./types";

export default function App() {
  const [overlay, setOverlay] = useState<OverlayKind>(null);
  const [cart, setCart] = useState<Cart>({ ...EMPTY_CART });
  const [bumpKey, setBumpKey] = useState(0);
  const [toast, setToast] = useState<ToastState>(null);

  const cartRef = useRef<HTMLButtonElement | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);

  const notify = useCallback((message: string) => {
    setToast({ id: Date.now(), message });
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 3200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  const add = useCallback(
    (id: ProductId) => {
      setCart((prev) => ({
        ...prev,
        [id]: Math.min(9, prev[id] + 1),
      }));
      setBumpKey((k) => k + 1);
      notify(`${PRODUCTS[id].ku} زیادکرا بۆ سەبەت.`);
    },
    [notify],
  );

  const qty = useCallback((id: ProductId, delta: number) => {
    setCart((prev) => {
      const next = Math.max(0, Math.min(9, prev[id] + delta));
      if (next === prev[id]) return prev;
      return { ...prev, [id]: next };
    });
    if (delta > 0) setBumpKey((k) => k + 1);
  }, []);

  const checkout = useCallback(() => {
    if (cartCount(cart) === 0) {
      notify("سەبەتەکەت هێشتا بەتاڵە.");
      return;
    }
    setCart({ ...EMPTY_CART });
    setOverlay(null);
    notify("داواکارییەکەت تۆمارکرا — سوپاس بۆ متمانەت.");
  }, [cart, notify]);

  const auth = useCallback(() => {
    setOverlay(null);
    notify("بەخێربێیت بۆ N07 — هەژمارەکەت ئامادەیە.");
  }, [notify]);

  const closeOverlay = useCallback(() => setOverlay(null), []);
  const openOverlay = useCallback((kind: OverlayKind) => setOverlay(kind), []);

  /* entrance: staggered blur-up after fonts are ready */
  useLayoutEffect(() => {
    const still = new URLSearchParams(window.location.search).has("still");
    const reduce =
      still || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-r]"));

    if (reduce) {
      document.body.classList.remove("pre");
      return;
    }

    document.body.classList.add("pre");
    let done = false;
    let failsafe = 0;

    const reveal = () => {
      if (done) return;
      done = true;
      els.forEach((el, i) => {
        el.animate(
          [
            { opacity: 0, transform: "translateY(10px)", filter: "blur(4px)" },
            { opacity: 1, transform: "translateY(0px)", filter: "blur(0px)" },
          ],
          {
            duration: 1000,
            delay: 120 + i * 45,
            easing: "cubic-bezier(.22,.61,.36,1)",
            fill: "backwards",
          },
        );
      });
      window.setTimeout(
        () => document.body.classList.remove("pre"),
        120 + els.length * 45 + 1040,
      );
    };

    failsafe = window.setTimeout(reveal, 1800);
    if (document.fonts?.ready) {
      document.fonts.ready
        .then(() => {
          window.clearTimeout(failsafe);
          reveal();
        })
        .catch(() => reveal());
    } else {
      reveal();
    }

    return () => {
      window.clearTimeout(failsafe);
      document.body.classList.remove("pre");
    };
  }, []);

  const count = cartCount(cart);

  return (
    <>
      <div className="app">
        <Header
          cartRef={cartRef}
          count={count}
          bumpKey={bumpKey}
          onOpen={openOverlay}
        />

        <main className="main">
          <div className="left">
            <BrandCard onAbout={() => openOverlay("about")} />
            <div className="duo">
              <CollectionCard onAdd={add} />
              <KlashCard onAdd={add} />
            </div>
          </div>

          <ProductPanel cartRef={cartRef} onAdd={add} />
        </main>
      </div>

      <Overlay
        kind={overlay}
        onClose={closeOverlay}
        onNavigate={openOverlay}
        cart={cart}
        onQty={qty}
        onAdd={add}
        onCheckout={checkout}
        onAuth={auth}
      />

      {toast && (
        <div className="toast" role="status" key={toast.id}>
          <Check />
          <span>{toast.message}</span>
        </div>
      )}
    </>
  );
}
