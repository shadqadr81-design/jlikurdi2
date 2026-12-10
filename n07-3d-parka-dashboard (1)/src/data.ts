export type ProductId = "shapik" | "shal" | "klash";

export type Product = {
  id: ProductId;
  ku: string;
  latin: string;
  collection: string;
  price: number;
  image: string;
  imagePosition?: string;
  blurb: string;
};

export const PRODUCTS: Record<ProductId, Product> = {
  shapik: {
    id: "shapik",
    ku: "شاڵ و شاپکی دەستچنراو",
    latin: "SHAPIK — ERBIL 1974",
    collection: "هەولێر · کۆلێکشنی ١٩٧٤",
    price: 245000,
    image: "/images/views/view_0.webp",
    blurb: "شاڵ و شاپکێ دەستچنراو، دروستکراوی هەولێر",
  },
  shal: {
    id: "shal",
    ku: "کراسی ئێوارەی کوردی",
    latin: "KURDISH EVENING DRESS",
    collection: "دهۆک · کۆلێکشنی زیوی",
    price: 320000,
    image: "/images/collection.webp",
    imagePosition: "62% 40%",
    blurb: "کراسێکی نەریتی بە نەخشە زیوی و دەستچنراو",
  },
  klash: {
    id: "klash",
    ku: "کلاشی دەستی ڕیمە",
    latin: "KLASH BY RIME",
    collection: "سلێمانی · ئەرشیفی کلاش",
    price: 68000,
    image: "/images/klash.webp",
    imagePosition: "50% 55%",
    blurb: "کلاشی دەستچن، بە نەخشە کوردییەکان",
  },
};

export const PRODUCT_LIST = [PRODUCTS.shapik, PRODUCTS.klash, PRODUCTS.shal];

export function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US").format(value);
}

export type Cart = Record<ProductId, number>;

export const EMPTY_CART: Cart = { shapik: 0, shal: 0, klash: 0 };

export function cartCount(cart: Cart) {
  return Object.values(cart).reduce((sum, n) => sum + n, 0);
}

export function cartTotal(cart: Cart) {
  return (Object.keys(cart) as ProductId[]).reduce(
    (sum, id) => sum + cart[id] * PRODUCTS[id].price,
    0,
  );
}
