export type OverlayKind =
  | "about"
  | "guides"
  | "shop"
  | "search"
  | "cart"
  | "account"
  | null;

export type ToastState = { id: number; message: string } | null;
