import { Link } from "react-router";
import { useLocale } from "~/context/locale";
import { profile } from "~/data/profile";
import { Icon } from "~/components/ui/Icon";

export function Footer() {
  const { locale } = useLocale();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--color-line)] bg-[var(--color-surface)]">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="flex size-7 items-center justify-center rounded-lg bg-[var(--color-ink)] text-[11px] font-bold text-[var(--color-canvas)]">
                KT
              </span>
              <span className="font-semibold tracking-tight">{profile.name.en}</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-soft)]">
              {locale === "th"
                ? "ยินดีต้อนรับทุกโอกาส ทั้งงานประจำ งานฟรีแลนซ์ และโปรเจกต์ที่ช่วยเรื่องร้านค้าออนไลน์ได้"
                : "Open to full-time roles, freelance work, and projects that solve a real shop's problems."}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-12 gap-y-2 sm:gap-x-16">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-ink-faint)]">
                {locale === "th" ? "เมนู" : "Menu"}
              </span>
              <a href="#work" className="text-sm text-[var(--color-ink-soft)] transition-colors hover:text-[var(--color-ink)]">
                {locale === "th" ? "ผลงาน" : "Work"}
              </a>
              <a href="#skills" className="text-sm text-[var(--color-ink-soft)] transition-colors hover:text-[var(--color-ink)]">
                {locale === "th" ? "ทักษะ" : "Skills"}
              </a>
              <a href="#about" className="text-sm text-[var(--color-ink-soft)] transition-colors hover:text-[var(--color-ink)]">
                {locale === "th" ? "เกี่ยวกับ" : "About"}
              </a>
              <a href="#contact" className="text-sm text-[var(--color-ink-soft)] transition-colors hover:text-[var(--color-ink)]">
                {locale === "th" ? "ติดต่อ" : "Contact"}
              </a>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-ink-faint)]">
                {locale === "th" ? "ติดต่อ" : "Elsewhere"}
              </span>
              <a
                href={profile.githubPrimary}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-center gap-1.5 text-sm text-[var(--color-ink-soft)] transition-colors hover:text-[var(--color-ink)]"
              >
                <Icon name="github" className="size-3.5" />
                GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-center gap-1.5 text-sm text-[var(--color-ink-soft)] transition-colors hover:text-[var(--color-ink)]"
              >
                <Icon name="linkedin" className="size-3.5" />
                LinkedIn
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-1.5 text-sm text-[var(--color-ink-soft)] transition-colors hover:text-[var(--color-ink)]"
              >
                <Icon name="mail" className="size-3.5" />
                Email
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[var(--color-line)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] text-[var(--color-ink-faint)]">
            © {year} {profile.name.en}. {locale === "th" ? "สร้างด้วย React + Vite" : "Built with React + Vite"}
          </p>
          <Link
            to="/"
            className="font-mono text-[11px] text-[var(--color-ink-faint)] transition-colors hover:text-[var(--color-ink)]"
          >
            ↑ {locale === "th" ? "กลับขึ้นบน" : "Back to top"}
          </Link>
        </div>
      </div>
    </footer>
  );
}