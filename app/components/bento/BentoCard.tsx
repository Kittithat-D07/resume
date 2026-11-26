import type { ReactNode } from "react";

/**
 * BentoCard — การ์ดพื้นฐานของเลย์อุต
 * ใช้ `className` ควบคุม span บนกริด 12 คอลัมน์
 */
export function BentoCard({
  children,
  className = "",
  as: Tag = "div",
  interactive = false,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "section" | "aside";
  interactive?: boolean;
}) {
  return (
    <Tag
      className={`card-surface relative overflow-hidden ${
        interactive
          ? "transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-line-strong)] hover:shadow-[var(--shadow-lift)]"
          : ""
      } ${className}`}
    >
      {children}
    </Tag>
  );
}

/** หัวการ์ด — ป้ายเล็ก ๆ แบบ monospace */
export function CardLabel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-ink-faint)] ${className}`}
    >
      {children}
    </span>
  );
}