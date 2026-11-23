import React from 'react';

type P = {size?: number; color?: string; stroke?: number};

const S: React.FC<P & {children: React.ReactNode}> = ({size = 28, color = 'currentColor', stroke = 2.2, children}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

export const IconCheck: React.FC<P> = (p) => (
  <S {...p}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </S>
);
export const IconChat: React.FC<P> = (p) => (
  <S {...p}>
    <path d="M20 11.5a8 8 0 0 1-11.6 7.1L4 20l1.4-4.2A8 8 0 1 1 20 11.5z" />
  </S>
);
export const IconBag: React.FC<P> = (p) => (
  <S {...p}>
    <path d="M5 8h14l-1 12H6L5 8z" />
    <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
  </S>
);
export const IconTruck: React.FC<P> = (p) => (
  <S {...p}>
    <path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" />
    <circle cx="7" cy="17.5" r="1.8" />
    <circle cx="17" cy="17.5" r="1.8" />
  </S>
);
export const IconReceipt: React.FC<P> = (p) => (
  <S {...p}>
    <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3z" />
    <path d="M9 8h6M9 12h6" />
  </S>
);
export const IconCard: React.FC<P> = (p) => (
  <S {...p}>
    <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
    <path d="M3 10h18" />
  </S>
);
export const IconBell: React.FC<P> = (p) => (
  <S {...p}>
    <path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15L6 16z" />
    <path d="M10 20.5a2 2 0 0 0 4 0" />
  </S>
);
export const IconLock: React.FC<P> = (p) => (
  <S {...p}>
    <rect x="5" y="11" width="14" height="9" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </S>
);
export const IconFlash: React.FC<P> = (p) => (
  <S {...p}>
    <path d="M9 3h6l-1 5h-4L9 3zM10 8h4v12h-4z" />
  </S>
);
export const IconCamera: React.FC<P> = (p) => (
  <S {...p}>
    <path d="M4 8h3l2-2.5h6L17 8h3v11H4z" />
    <circle cx="12" cy="13.5" r="3.5" />
  </S>
);
export const IconWhatsApp: React.FC<P> = (p) => (
  <S {...p}>
    <path d="M20 11.5a8 8 0 0 1-11.6 7.1L4 20l1.4-4.2A8 8 0 1 1 20 11.5z" />
    <path d="M9 9.2c0 3 2.6 5.7 5.8 5.8l1-1.3-1.8-.9-.8.8c-1-.4-1.9-1.3-2.4-2.4l.8-.8-.9-1.8-1.3 1z" />
  </S>
);
