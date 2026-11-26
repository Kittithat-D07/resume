import type { ReactNode } from "react";

/* -------------------------------------------------------------------------- */
/*  Badge — ป้ายเล็ก ๆ สำหรับ stack / สถานะ                                         */
/* -------------------------------------------------------------------------- */
export function Badge({
  children,
  tone = "neutral",
  className = "",
}: {
  children: ReactNode;
  tone?: "neutral" | "accent" | "success" | "outline";
  className?: string;
}) {
  const tones = {
    neutral: "bg-[var(--color-surface-muted)] text-[var(--color-ink-soft)] border-[var(--color-line)]",
    accent: "bg-[var(--color-accent-soft)] text-[var(--color-accent-strong)] border-transparent",
    success: "bg-[var(--color-success-soft)] text-[var(--color-success)] border-transparent",
    outline: "bg-transparent text-[var(--color-ink-soft)] border-[var(--color-line-strong)]",
  } as const;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] leading-none tracking-tight ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*  SectionHeading — หัวข้อส่วน พร้อมเลขลำดับแบบ monospace                        */
/* -------------------------------------------------------------------------- */
export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: {
  index?: string;
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-8 flex flex-col gap-3">
      {eyebrow ? (
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-ink-faint)]">
          {index ? <span className="text-[var(--color-accent)]">{index}</span> : null}
          <span>{eyebrow}</span>
        </div>
      ) : null}
      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
      {description ? (
        <p className="max-w-2xl text-[15px] leading-relaxed text-[var(--color-ink-soft)]">{description}</p>
      ) : null}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Icon — inline SVG เล็ก ๆ ไม่พึ่ง dependency ภายนอก                          */
/* -------------------------------------------------------------------------- */
export function Icon({ name, className = "size-4" }: { name: IconName; className?: string }) {
  const paths: Record<IconName, ReactNode> = {
    github: (
      <path
        fill="currentColor"
        d="M12 .5C5.73.5.5 5.73.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.3-1.7-1.3-1.7-1.05-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.72 1.27 3.38.97.1-.75.4-1.27.74-1.56-2.56-.3-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.5 3.17-1.18 3.17-1.18.63 1.59.24 2.76.12 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.27 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.2.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z"
      />
    ),
    linkedin: (
      <path
        fill="currentColor"
        d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z"
      />
    ),
    mail: (
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 6.75A1.75 1.75 0 0 1 4.75 5h14.5A1.75 1.75 0 0 1 21 6.75v10.5A1.75 1.75 0 0 1 19.25 19H4.75A1.75 1.75 0 0 1 3 17.25V6.75Zm1.4-.25L12 12.1l7.6-5.6"
      />
    ),
    phone: (
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6.6 3.5h2.2l1.3 3.3-1.7 1.2a11.5 11.5 0 0 0 5.6 5.6l1.2-1.7 3.3 1.3v2.2a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z"
      />
    ),
    pin: (
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 21s6.5-5.6 6.5-10.5a6.5 6.5 0 1 0-13 0C5.5 15.4 12 21 12 21Z M12 13a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"
      />
    ),
    external: (
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M13 5h6v6M19 5l-8 8M18 14v4.5A1.5 1.5 0 0 1 16.5 20h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10"
      />
    ),
    copy: (
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 9V5.75A1.75 1.75 0 0 1 10.75 4h7.5A1.75 1.75 0 0 1 20 5.75v7.5A1.75 1.75 0 0 1 18.25 15H15M5.75 9h7.5A1.75 1.75 0 0 1 15 10.75v7.5A1.75 1.75 0 0 1 13.25 20h-7.5A1.75 1.75 0 0 1 4 18.25v-7.5A1.75 1.75 0 0 1 5.75 9Z"
      />
    ),
    arrow: (
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 12h13m-5.5-6L19 12l-6.5 6"
      />
    ),
    sun: (
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        d="M12 4V2.5m0 19V20m8-8h1.5M2.5 12H4m13.66-5.66 1.06-1.06M5.28 18.72l1.06-1.06m0-12.32L5.28 6.28m13.44 11.44-1.06-1.06M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z"
      />
    ),
    moon: (
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M20 14.2A8.2 8.2 0 0 1 9.8 4 8.5 8.5 0 1 0 20 14.2Z"
      />
    ),
    terminal: (
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m5 7 4 4.5L5 16m6.5 0H16"
      />
    ),
    search: (
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5 -2 4.5 4.5"
      />
    ),
    close: (
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        d="M6 6l12 12M18 6 6 18"
      />
    ),
    check: (
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m4.5 12.5 4.5 4.5L19.5 7"
      />
    ),
    download: (
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3.5v11m0 0 4-4m-4 4-4-4M4.5 19h15"
      />
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={`shrink-0 ${className}`}
    >
      {paths[name]}
    </svg>
  );
}

export type IconName =
  | "github"
  | "linkedin"
  | "mail"
  | "phone"
  | "pin"
  | "external"
  | "copy"
  | "arrow"
  | "sun"
  | "moon"
  | "terminal"
  | "search"
  | "close"
  | "check"
  | "download";
