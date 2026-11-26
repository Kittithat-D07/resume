import type { MetaFunction } from "react-router";
import { Link } from "react-router";
import { useLocale } from "~/context/locale";
import { profile } from "~/data/profile";
import { Icon } from "~/components/ui/Icon";

export const meta: MetaFunction = () => [
  { title: `404 — ${profile.name.en}` },
  { name: "robots", content: "noindex" },
];

export default function NotFound() {
  const { locale } = useLocale();

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-6xl font-bold tracking-tight text-[var(--color-accent)]">404</p>

      <h1 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
        {locale === "th" ? "ไม่พบหน้านี้" : "This page does not exist"}
      </h1>
      <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[var(--color-ink-soft)]">
        {locale === "th"
          ? "อาจจะพิมพ์ URL ผิด หรือหน้านี้ถูกย้ายไปแล้ว ลองกลับไปหน้าแรกดูนะ"
          : "The URL might be mistyped, or the page has moved. Let me take you back to the work."}
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full bg-[var(--color-ink)] px-4 py-2.5 text-sm font-medium text-[var(--color-canvas)] transition-transform duration-200 hover:-translate-y-0.5"
        >
          <Icon name="arrow" className="size-4 rotate-180" />
          {locale === "th" ? "กลับหน้าแรก" : "Back home"}
        </Link>
        <a
          href="#work"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--color-line-strong)] px-4 py-2.5 text-sm font-medium transition-colors duration-200 hover:bg-[var(--color-surface-muted)]"
        >
          {locale === "th" ? "ดูผลงาน" : "See the work"}
        </a>
      </div>
    </div>
  );
}