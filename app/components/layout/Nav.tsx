import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useLocale } from "~/context/locale";
import { useTheme } from "~/context/theme";
import { profile } from "~/data/profile";
import { Icon } from "~/components/ui/Icon";
import { TerminalEasterEgg } from "~/components/playful/TerminalEasterEgg";

type NavItem = {
  id: string;
  label: { th: string; en: string };
};

const NAV_ITEMS: NavItem[] = [
  { id: "work", label: { th: "ผลงาน", en: "Work" } },
  { id: "skills", label: { th: "ทักษะ", en: "Skills" } },
  { id: "about", label: { th: "เกี่ยวกับ", en: "About" } },
  { id: "experience", label: { th: "ประสบการณ์", en: "Experience" } },
  { id: "contact", label: { th: "ติดต่อ", en: "Contact" } },
];

export function Nav() {
  const { locale, toggle } = useLocale();
  const { theme, toggle: toggleTheme } = useTheme();
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (node): node is HTMLElement => Boolean(node),
    );

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-[var(--color-line)] bg-[var(--color-canvas)]/85 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8"
      >
        <Link
          to="/"
          className="group flex items-center gap-2.5 font-mono text-sm font-semibold tracking-tight"
          onClick={() => setMenuOpen(false)}
        >
          <span className="flex size-7 items-center justify-center rounded-lg bg-[var(--color-ink)] text-[11px] font-bold text-[var(--color-canvas)] transition-transform duration-300 group-hover:rotate-6">
            KT
          </span>
          <span className="hidden sm:inline">{profile.name.en}</span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative rounded-full px-3 py-1.5 text-sm transition-colors duration-200 ${
                    isActive
                      ? "text-[var(--color-ink)]"
                      : "text-[var(--color-ink-soft)] hover:text-[var(--color-ink)]"
                  }`}
                >
                  {item.label[locale]}
                  {isActive ? (
                    <span className="absolute inset-x-3 -bottom-0.5 h-px bg-[var(--color-accent)]" />
                  ) : null}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggle}
            className="rounded-full border border-[var(--color-line)] px-2.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wide transition-colors duration-200 hover:border-[var(--color-line-strong)] hover:bg-[var(--color-surface-muted)]"
            aria-label={locale === "th" ? "Switch to English" : "เปลี่ยนเป็นภาษาไทย"}
          >
            {locale === "th" ? "EN" : "TH"}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="flex size-9 items-center justify-center rounded-full border border-[var(--color-line)] transition-colors duration-200 hover:border-[var(--color-line-strong)] hover:bg-[var(--color-surface-muted)]"
            aria-label={theme === "light" ? "Switch to dark mode" : "เปลี่ยนเป็นโหมดมืด"}
          >
            <Icon name={theme === "light" ? "moon" : "sun"} className="size-4" />
          </button>

          <a
            href={profile.resumeUrl}
            className="hidden items-center gap-1.5 rounded-full bg-[var(--color-ink)] px-3.5 py-2 text-sm font-medium text-[var(--color-canvas)] transition-transform duration-200 hover:-translate-y-0.5 sm:inline-flex"
          >
            <Icon name="download" className="size-3.5" />
            CV
          </a>

          <TerminalEasterEgg />

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex size-9 items-center justify-center rounded-full border border-[var(--color-line)] md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label="Menu"
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 block h-px w-full bg-current transition-transform duration-200 ${
                  menuOpen ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 block h-px w-full bg-current transition-opacity duration-200 ${
                  menuOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 block h-px w-full bg-current transition-transform duration-200 ${
                  menuOpen ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      {menuOpen ? (
        <div
          id="mobile-menu"
          className="animate-[pop-in_0.18s_var(--ease-out-soft)_both] border-t border-[var(--color-line)] bg-[var(--color-surface)] md:hidden"
        >
          <ul className="mx-auto max-w-6xl px-5 py-3 sm:px-8">
            {NAV_ITEMS.map((item, index) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between border-b border-[var(--color-line)] py-3 text-[15px] last:border-0"
                >
                  {item.label[locale]}
                  <span className="font-mono text-[11px] text-[var(--color-ink-faint)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </a>
              </li>
            ))}
            <li className="pt-3">
              <a
                href={profile.resumeUrl}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 text-sm font-medium text-[var(--color-accent-strong)]"
              >
                <Icon name="download" className="size-4" />
                {locale === "th" ? "ดาวน์โหลด CV" : "Download CV"}
              </a>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}