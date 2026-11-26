import React from "react";

export const Carte: React.FC<{
  children?: React.ReactNode;
  fond?: string;
  rayon?: number;
  padding?: number;
  ombre?: boolean;
  style?: React.CSSProperties;
}> = ({ children, fond = "#FFFFFF", rayon = 28, padding = 32, ombre = true, style }) => (
  <div
    style={{
      background: fond,
      borderRadius: rayon,
      padding,
      boxShadow: ombre
        ? "0 30px 60px rgba(40,34,26,0.12), 0 6px 16px rgba(40,34,26,0.08)"
        : undefined,
      ...style,
    }}
  >
    {children}
  </div>
);
