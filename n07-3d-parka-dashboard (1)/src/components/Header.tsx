import { useEffect, type RefObject } from "react";
import { Account, ArrowRight, Bag, Search, Star } from "./icons";
import type { OverlayKind } from "../types";

type Props = {
  cartRef: RefObject<HTMLButtonElement | null>;
  count: number;
  bumpKey: number;
  onOpen: (kind: OverlayKind) => void;
};

export default function Header({ cartRef, count, bumpKey, onOpen }: Props) {
  useEffect(() => {
    if (!bumpKey) return;
    const btn = cartRef.current;
    if (!btn) return;
    btn.classList.remove("bump");
    void btn.offsetWidth;
    btn.classList.add("bump");

    const badge = btn.querySelector<HTMLElement>("#badge");
    if (badge) {
      badge.classList.remove("pop");
      void badge.offsetWidth;
      badge.classList.add("pop");
    }
  }, [bumpKey, cartRef]);

  return (
    <header className="tbar">
      <button
        className="logo"
        type="button"
        aria-label="N07 — دەربارەی ئەرشیف"
        onClick={() => onOpen("about")}
      >
        <Star />
      </button>

      <div className="nav-group">
        <button type="button" className="navp" data-r onClick={() => onOpen("about")}>
          <span className="k">دەربارە</span>
        </button>
        <button
          type="button"
          className="navp navp--guides"
          data-r
          onClick={() => onOpen("guides")}
        >
          <span className="k">ڕێبەرەکان</span>
        </button>
      </div>

      <span className="tbar-spacer" aria-hidden="true" />

      <button type="button" className="navp shop" data-r onClick={() => onOpen("shop")}>
        <span className="k">فرۆشگا</span>
        <span className="arr-circle" aria-hidden="true">
          <ArrowRight />
        </span>
      </button>

      <span className="tbar-spacer" aria-hidden="true" />

      <div className="icons">
        <button
          type="button"
          className="ic"
          aria-label="گەڕان لە ئەرشیف"
          onClick={() => onOpen("search")}
        >
          <Search />
        </button>

        <button
          ref={cartRef}
          type="button"
          className="ic cart"
          aria-label={`سەبەت — ${count} پارچە`}
          onClick={() => onOpen("cart")}
        >
          <Bag />
          <span id="badge" className={count > 0 ? "show" : ""} aria-hidden="true">
            {count}
          </span>
        </button>

        <button
          type="button"
          className="ic me"
          aria-label="هەژماری من"
          onClick={() => onOpen("account")}
        >
          <Account />
        </button>
      </div>

      <span className="sr" aria-live="polite">
        {count > 0 ? `${count} پارچە لە سەبەتدا` : "سەبەت بەتاڵە"}
      </span>
    </header>
  );
}
