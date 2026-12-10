import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

export function Star(props: P) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" {...props}>
      <path d="M8 0c.6 4.4 3.6 7.4 8 8-4.4.6-7.4 3.6-8 8-.6-4.4-3.6-7.4-8-8 4.4-.6 7.4-3.6 8-8z" />
    </svg>
  );
}

export function Search(props: P) {
  return (
    <svg viewBox="0 0 21 21" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" aria-hidden="true" {...props}>
      <circle cx="9" cy="9" r="5.5" />
      <path d="M13.2 13.2 18 18" />
    </svg>
  );
}

export function Bag(props: P) {
  return (
    <svg viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M1.8 3.2h2.3l1.8 10h9.4l1.8-7.4H5.2" />
      <circle cx="8" cy="17.6" r="1.05" />
      <circle cx="14.6" cy="17.6" r="1.05" />
    </svg>
  );
}

export function Account(props: P) {
  return (
    <svg viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" aria-hidden="true" {...props}>
      <circle cx="11" cy="7.8" r="3.3" />
      <path d="M4.4 19.4c0-3.6 2.9-6.1 6.6-6.1s6.6 2.5 6.6 6.1" />
    </svg>
  );
}

export function ArrowRight(props: P) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M2 8h12M10 4l4 4-4 4" />
    </svg>
  );
}

export function ArrowLeft(props: P) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M14 8H2M6 4 2 8l4 4" />
    </svg>
  );
}

export function Plus(props: P) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" aria-hidden="true" {...props}>
      <path d="M8 2.6v10.8M2.6 8h10.8" />
    </svg>
  );
}

export function Minus(props: P) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" aria-hidden="true" {...props}>
      <path d="M2.6 8h10.8" />
    </svg>
  );
}

export function Close(props: P) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" aria-hidden="true" {...props}>
      <path d="M3 3l10 10M13 3 3 13" />
    </svg>
  );
}

export function Check(props: P) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M2.6 8.4 6.2 12 13.4 3.8" />
    </svg>
  );
}

export function Rotate(props: P) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M13.4 8a5.4 5.4 0 1 1-1.6-3.8" />
      <path d="M13.7 1.6v3.2h-3.2" />
    </svg>
  );
}

export function Globe(props: P) {
  return (
    <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth={1.2} aria-hidden="true" {...props}>
      <circle cx="14" cy="14" r="10.2" />
      <ellipse cx="14" cy="14" rx="4.2" ry="10.2" />
      <path d="M4.4 10.2h19.2M4.4 17.8h19.2M14 3.8v20.4" opacity="0.55" />
    </svg>
  );
}

export function Sparkle(props: P) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M8 1c.4 3.2 2.8 5.6 6 6-3.2.4-5.6 2.8-6 6-.4-3.2-2.8-5.6-6-6 3.2-.4 5.6-2.8 6-6z" />
    </svg>
  );
}

export function Play(props: P) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M4.5 2.8 13 8l-8.5 5.2z" />
    </svg>
  );
}
