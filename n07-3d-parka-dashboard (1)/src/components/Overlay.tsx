import { useEffect, useState, type ReactNode } from "react";
import {
  Bag,
  Close,
  Minus,
  Plus,
  Search,
  Sparkle,
} from "./icons";
import {
  PRODUCTS,
  PRODUCT_LIST,
  cartCount,
  cartTotal,
  formatPrice,
  type Cart,
  type Product,
  type ProductId,
} from "../data";
import type { OverlayKind } from "../types";

type Props = {
  kind: OverlayKind;
  onClose: () => void;
  onNavigate: (kind: OverlayKind) => void;
  cart: Cart;
  onQty: (id: ProductId, delta: number) => void;
  onAdd: (id: ProductId) => void;
  onCheckout: () => void;
  onAuth: () => void;
};

const TITLES: Record<Exclude<OverlayKind, null>, { title: string; eyebrow: string }> = {
  about: { title: "ئەرشیفی N07", eyebrow: "About the archive" },
  guides: { title: "ڕێنمایی قەبارە و چاودێری", eyebrow: "Care & fit" },
  shop: { title: "کۆلێکشنی ئەم وەرزە", eyebrow: "The shop" },
  search: { title: "گەڕان لە ئەرشیف", eyebrow: "Search N07" },
  cart: { title: "سەبەتی هەڵبژاردن", eyebrow: "Your bag" },
  account: { title: "هەژماری من", eyebrow: "Account" },
};

function ProductRow({ product, onAdd }: { product: Product; onAdd: (id: ProductId) => void }) {
  return (
    <div className="product-card">
      <div className="pc-img">
        <img src={product.image} alt={product.ku} style={{ objectPosition: product.imagePosition }} />
      </div>
      <div>
        <div className="pc-name">{product.ku}</div>
        <div className="pc-sub">{product.latin}</div>
        <div className="pc-price">
          {formatPrice(product.price)} <span>د.ع</span>
        </div>
      </div>
      <button type="button" className="btn-line" onClick={() => onAdd(product.id)}>
        <Plus style={{ width: 11, height: 11 }} />
        زیادکردن
      </button>
    </div>
  );
}

export default function Overlay({
  kind,
  onClose,
  onNavigate,
  cart,
  onQty,
  onAdd,
  onCheckout,
  onAuth,
}: Props) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!kind) return;
    setQuery("");
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [kind, onClose]);

  if (!kind) return null;

  const meta = TITLES[kind];
  const count = cartCount(cart);
  const total = cartTotal(cart);
  const items = (Object.keys(cart) as ProductId[]).filter((id) => cart[id] > 0);

  const q = query.trim().toLowerCase();
  const results = PRODUCT_LIST.filter((p) =>
    q.length === 0
      ? true
      : `${p.ku} ${p.latin} ${p.collection} ${p.blurb}`.toLowerCase().includes(q),
  );

  let body: ReactNode = null;

  if (kind === "about") {
    body = (
      <>
        <div className="modal-banner">
          <img src="/images/collection.webp" alt="کراسی کوردی لە گوندێکی شاخاوی" />
          <span className="banner-cap">Erbil · Kurdistan</span>
        </div>
        <div className="ku">
          <p>
            N07 ئەرشیفێکی سەربەخۆیە بۆ جلوبەرگی نەریتی کوردی. لە شاپکی هەولێرەوە بۆ
            کراسی زیوی دهۆک، هەر پارچەیەک لە ئەرشیفدا بە دەستی دروستکەرێکی ناسراو
            دروستکراوە و بە وردی پشکنراوە.
          </p>
          <p>
            ئامانجمان پاراستنی نەخش، قورساییەکانی قوماش و زانیارییەکەیە کە لە
            نەوەدەکانەوە بۆ ئەمڕۆ گەیشتووە — بەبێ ئەوەی ئەسڵەکەی لەدەست بدات.
          </p>
        </div>

        <div className="stats">
          <div className="stat">
            <b>24</b>
            <span>دروستکەری دەستچن</span>
          </div>
          <div className="stat">
            <b>03</b>
            <span>شاری ئەرشیف</span>
          </div>
          <div className="stat">
            <b>120</b>
            <span>پارچەی تۆمارکراو</span>
          </div>
        </div>

        <p className="ku" style={{ fontSize: 12 }}>
          هەر پارچەیەک لەگەڵ ناسنامەی دروستکەر، ساڵی دروستکردن و شوێنی
          دەستنیشانکرارەوە دەگاتە لای تۆ.
        </p>

        <div style={{ display: "flex", gap: 8, marginTop: 18, flexWrap: "wrap" }}>
          <button type="button" className="btn-dark" onClick={() => onNavigate("shop")}>
            <Sparkle style={{ width: 13, height: 13 }} />
            بینینی کۆلێکشن
          </button>
          <button type="button" className="btn-line" onClick={() => onNavigate("guides")}>
            ڕێنمایی قەبارە
          </button>
        </div>
      </>
    );
  }

  if (kind === "guides") {
    body = (
      <>
        <div className="guide-block">
          <h4>قەبارە و پێوانە</h4>
          <table className="size-table">
            <thead>
              <tr>
                <th>Size</th>
                <th>Chest</th>
                <th>Length</th>
                <th>Sleeve</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>M</td>
                <td>104 cm</td>
                <td>76 cm</td>
                <td>62 cm</td>
              </tr>
              <tr>
                <td>L</td>
                <td>110 cm</td>
                <td>78 cm</td>
                <td>63 cm</td>
              </tr>
            </tbody>
          </table>
          <p className="ku" style={{ fontSize: 11.5, marginTop: 10 }}>
            شاپک بە شێوەی ئازاد دادەنرێت. ئەگەر لە نێوان دوو قەبارەدایت، قەبارەی
            گەورەتر هەڵبژێرە.
          </p>
        </div>

        <div className="guide-block">
          <h4>چاودێری پارچە</h4>
          <p className="ku">
            بە دەستی و لە ئاوی سارد بشۆ. وشککردن لە سێبەردا بەسە. ئوتووی کەم
            بەکاربهێنە و هیچ جۆرە سپییەک لەسەر نەخشە زیوییەکان مەکە.
          </p>
        </div>

        <div className="guide-block">
          <h4>گەیاندن و گەڕاندنەوە</h4>
          <p className="ku">
            ناردن لە هەولێر و سلێمانی لە ماوەی ٢–٤ ڕۆژی کاردا. گەڕاندنەوە تا ١٤
            ڕۆژ بەردەستە، ئەگەر پارچەکە بەبێ بەکارهێنان بێت.
          </p>
        </div>

        <button
          type="button"
          className="btn-dark"
          style={{ marginTop: 18 }}
          onClick={() => onNavigate("shop")}
        >
          بینینی پارچە بەردەستەکان
        </button>
      </>
    );
  }

  if (kind === "shop") {
    body = (
      <>
        <p className="ku" style={{ marginBottom: 14 }}>
          کۆلێکشنی پایز و زستانی ٢٠٢٦ — هەڵبژاردەیەک لە دەستچنەکانی کوردستان.
        </p>
        <div className="product-grid">
          {PRODUCT_LIST.map((product) => (
            <ProductRow key={product.id} product={product} onAdd={onAdd} />
          ))}
        </div>
        <p className="note">
          نرخی نیشاندراو بە دیناری عێراقییە و گشت پارچەکان بە دەستی دروستکراون.
          هەر پارچەیەک تەنها بە یەک قەبارە بەرهەم دەهێنرێت.
        </p>
      </>
    );
  }

  if (kind === "search") {
    body = (
      <>
        <div className="search-wrap">
          <Search />
          <input
            className="field field--search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="گەڕان بۆ شاپک، کلاش، کراس…"
            aria-label="گەڕان لە ئەرشیف"
            autoFocus
          />
        </div>

        <div className="result-list">
          {results.length === 0 && (
            <div className="cart-empty">
              <Search />
              <p>هیچ پارچەیەک بەم گەڕانە نەدۆزرایەوە.</p>
            </div>
          )}
          {results.map((product) => (
            <div className="result" key={product.id}>
              <div className="result-thumb">
                <img
                  src={product.image}
                  alt={product.ku}
                  style={{ objectPosition: product.imagePosition }}
                />
              </div>
              <div className="result-copy">
                <div className="r-ku">{product.ku}</div>
                <div className="r-en">{product.latin}</div>
              </div>
              <div className="result-price">
                {formatPrice(product.price)} د.ع
              </div>
              <button type="button" className="btn-line" onClick={() => onAdd(product.id)}>
                زیادکردن
              </button>
            </div>
          ))}
        </div>
      </>
    );
  }

  if (kind === "cart") {
    body = (
      <>
        {items.length === 0 ? (
          <div className="cart-empty">
            <Bag />
            <p>سەبەتەکەت بەتاڵە — هێشتا دەرفەتی هەڵبژاردنت هەیە.</p>
            <button
              type="button"
              className="btn-dark"
              style={{ marginTop: 14 }}
              onClick={() => onNavigate("shop")}
            >
              بڕۆ بۆ فرۆشگا
            </button>
          </div>
        ) : (
          <>
            {items.map((id) => {
              const product = PRODUCTS[id];
              return (
                <div className="cart-row" key={id}>
                  <div className="cart-thumb">
                    <img
                      src={product.image}
                      alt={product.ku}
                      style={{ objectPosition: product.imagePosition }}
                    />
                  </div>
                  <div className="cart-info">
                    <div className="n">{product.ku}</div>
                    <div className="m">
                      {product.latin} · {formatPrice(product.price * cart[id])} د.ع
                    </div>
                  </div>
                  <div className="qty" aria-label={`بڕی ${product.ku}`}>
                    <button
                      type="button"
                      onClick={() => onQty(id, -1)}
                      aria-label="کەمکردنەوە"
                    >
                      <Minus style={{ width: 11, height: 11 }} />
                    </button>
                    <span>{cart[id]}</span>
                    <button
                      type="button"
                      onClick={() => onQty(id, 1)}
                      aria-label="زیادکردن"
                    >
                      <Plus style={{ width: 11, height: 11 }} />
                    </button>
                  </div>
                </div>
              );
            })}

            <div className="cart-total">
              <span className="lbl">
                کۆی گشتی · {count} پارچە
              </span>
              <span className="val">{formatPrice(total)} د.ع</span>
            </div>

            <div className="cart-actions">
              <button type="button" className="btn-dark" onClick={onCheckout}>
                تەواوکردنی داواکاری
              </button>
              <button type="button" className="btn-line" onClick={onClose}>
                بەردەوامبوون لە هەڵبژاردن
              </button>
            </div>
          </>
        )}

        <p className="note">
          ناردن بۆ هەموو شارەکانی کوردستان و شوێنەکانی دیکە بەردەستە. پارەدان لە
          کاتی وەرگرتندا یان بە کارتی بانکی.
        </p>
      </>
    );
  }

  if (kind === "account") {
    body = (
      <>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onAuth();
          }}
        >
          <div className="form-row">
            <input
              className="field"
              type="email"
              required
              placeholder="ئیمەیڵ"
              aria-label="ئیمەیڵ"
              autoComplete="email"
            />
          </div>
          <div className="form-row">
            <input
              className="field"
              type="password"
              required
              placeholder="وشەی نهێنی"
              aria-label="وشەی نهێنی"
              autoComplete="current-password"
            />
          </div>
          <button className="btn-dark" type="submit" style={{ width: "100%" }}>
            چوونەژوورەوە بۆ هەژمار
          </button>
        </form>

        <p className="note">
          هەژمار بۆ شوێنپێهەڵگرتنی داواکاری، هەڵبژاردن و ئاگاداربوونەوە لە
          پارچە نوێیەکانی ئەرشیف. هیچ زانیارییەک بۆ مەبەستی دیکە بەکارناهێنرێت.
        </p>
      </>
    );
  }

  return (
    <div
      className="scrim"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`modal${kind === "about" ? " modal--wide" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div className="modal-head">
          <div>
            <div className="modal-eyebrow">{meta.eyebrow}</div>
            <h2 className="modal-title" id="modal-title">
              {meta.title}
            </h2>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="داخستن"
            autoFocus={kind !== "search"}
          >
            <Close />
          </button>
        </div>
        <div className="modal-body">{body}</div>
      </div>
    </div>
  );
}
