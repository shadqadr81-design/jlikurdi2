import { Globe, Plus } from "./icons";
import type { ProductId } from "../data";

/* ---------------- brand ---------------- */

export function BrandCard({ onAbout }: { onAbout: () => void }) {
  return (
    <article className="card brand" aria-label="N07 — ئەرشیفی جلوبەرگی کوردی">
      <div className="wordmark" data-r>
        N07
      </div>

      <button className="about" type="button" data-r onClick={onAbout}>
        <span className="k">دەربارەی N07</span>
        <span className="about-plus" aria-hidden="true">
          <Plus />
        </span>
      </button>

      <div className="brand-serial" aria-hidden="true">
        EST. 1974
      </div>

      <div className="brand-copy" aria-hidden="true">
        <div className="brand-eyebrow">Kurdish heritage archive</div>
        <p className="brand-ku">
          لە دەستی دروستکەرانی کوردەوە
          <br />
          بۆ ئەرشیفی ئەم سەردەمە.
        </p>
      </div>

      <svg
        className="brand-motif"
        viewBox="0 0 220 120"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
        aria-hidden="true"
      >
        <path d="M6 14h208" strokeDasharray="1 7" strokeLinecap="round" />
        <path d="M18 62 48 32l30 30-30 30z" />
        <path d="M39 62 48 53l9 9-9 9z" />
        <path d="M88 62 108 42l20 20-20 20z" />
        <path d="M113 62l7-7 7 7-7 7z" />
        <path d="M150 62 174 38l24 24-24 24z" />
        <path d="M166 50l8-8 8 8" />
        <path d="M6 104h208" />
        <path d="M12 96l8 8-8 8M36 96l8 8-8 8M60 96l8 8-8 8M84 96l8 8-8 8M108 96l8 8-8 8M132 96l8 8-8 8M156 96l8 8-8 8M180 96l8 8-8 8M204 96l8 8-8 8" />
        <path d="M62 20v12M156 20v12" opacity=".6" />
      </svg>

      <div className="metas">
        <Globe className="globe" />
        <div className="meta">
          <span className="meta-title">بازاڕی N07</span>
          <span className="meta-sub">Only top makers</span>
        </div>
        <span className="meta-sep" aria-hidden="true" />
        <div className="meta meta--secondary">
          <span className="meta-title">جلوبەرگی نەریتی و فەرمی</span>
          <span className="meta-sub">F/W 2026 · Kurdistan</span>
        </div>
      </div>
    </article>
  );
}

/* ---------------- small cards ---------------- */

type SmallCardProps = {
  index: string;
  ku: string;
  eyebrow: string;
  image: string;
  imageClass: string;
  alt: string;
  live?: string;
  onAdd: (id: ProductId) => void;
  addLabel: string;
};

function SmallCard({
  index,
  ku,
  eyebrow,
  image,
  imageClass,
  alt,
  live,
  onAdd,
  addLabel,
}: SmallCardProps) {
  return (
    <article className="card sm">
      <h3 data-r>{ku}</h3>
      <span className="sm-index" aria-hidden="true">
        {index}
      </span>

      <div className="ph">
        <img
          src={image}
          alt={alt}
          className={imageClass}
          draggable={false}
          loading="eager"
        />
        {live && (
          <span className="live-tag">
            <span className="live-dot" aria-hidden="true" />
            {live}
          </span>
        )}
        <span className="sm-eyebrow" aria-hidden="true">
          {eyebrow}
        </span>
      </div>

      <button
        type="button"
        className="cardplus"
        aria-label={addLabel}
        onClick={() => onAdd(imageClass.includes("collection") ? "shal" : "klash")}
      >
        <Plus />
      </button>
    </article>
  );
}

export function CollectionCard({ onAdd }: { onAdd: (id: ProductId) => void }) {
  return (
    <SmallCard
      index="01 / 02"
      ku="کۆلێکشنی نوێ"
      eyebrow="New collection — Erbil"
      image="/images/collection.webp"
      imageClass="ph-photo--collection"
      alt="کراسێکی نەریتی کوردی لە گوندێکی شاخاوی لە کاتی بەیانیدا"
      live="Live archive"
      onAdd={onAdd}
      addLabel="زیادکردنی کراسی ئێوارە بۆ سەبەت"
    />
  );
}

export function KlashCard({ onAdd }: { onAdd: (id: ProductId) => void }) {
  return (
    <SmallCard
      index="02 / 02"
      ku="کلاشی ڕیمە"
      eyebrow="Future by Rime — Sulaymaniyah"
      image="/images/klash.webp"
      imageClass="ph-photo--klash"
      alt="کلاشێکی دەستچنی کوردی بە نەخشە ڕەش و سپی"
      onAdd={onAdd}
      addLabel="زیادکردنی کلاش بۆ سەبەت"
    />
  );
}
