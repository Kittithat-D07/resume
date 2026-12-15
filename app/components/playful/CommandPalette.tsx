import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { useLocale } from "~/context/locale";
import { visibleProjects } from "~/data/projects";
import { profile } from "~/data/profile";
import { Icon } from "~/components/ui/Icon";

type Command = {
  id: string;
  label: string;
  hint?: string;
  group: string;
  run: () => void;
};

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { locale } = useLocale();

  const commands = useMemo<Command[]>(() => {
    const go = (path: string) => () => {
      setOpen(false);
      navigate(path);
    };
    const scrollTo = (id: string) => () => {
      setOpen(false);
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const nav = locale === "th" ? "นำทาง" : "Navigate";
    const acts = locale === "th" ? "การกระทำ" : "Actions";

    const sectionCommands: Command[] = [
      { id: "nav-work", label: locale === "th" ? "ไปที่ ผลงาน" : "Go to Work", group: nav, run: scrollTo("work") },
      { id: "nav-skills", label: locale === "th" ? "ไปที่ ทักษะ" : "Go to Skills", group: nav, run: scrollTo("skills") },
      { id: "nav-about", label: locale === "th" ? "ไปที่ เกี่ยวกับ" : "Go to About", group: nav, run: scrollTo("about") },
      { id: "nav-exp", label: locale === "th" ? "ไปที่ ประสบการณ์" : "Go to Experience", group: nav, run: scrollTo("experience") },
      { id: "nav-contact", label: locale === "th" ? "ไปที่ ติดต่อ" : "Go to Contact", group: nav, run: scrollTo("contact") },
    ];

    const projectCommands: Command[] = visibleProjects.map((project) => ({
      id: `project-${project.slug}`,
      label: `${project.title.en} · ${project.year}`,
      hint: project.isLive ? "LIVE" : undefined,
      group: locale === "th" ? "โปรเจกต์" : "Projects",
      run: go(`/projects/${project.slug}`),
    }));

    const actionCommands: Command[] = [
      {
        id: "action-cv",
        label: locale === "th" ? "ดาวน์โหลด CV" : "Download CV",
        group: acts,
        run: () => {
          setOpen(false);
          window.location.href = profile.resumeUrl;
        },
      },
      {
        id: "action-email",
        label: locale === "th" ? "คัดลอกอีเมล" : "Copy email address",
        group: acts,
        run: () => {
          setOpen(false);
          navigator.clipboard?.writeText(profile.email);
        },
      },
      {
        id: "action-github",
        label: locale === "th" ? "เปิด GitHub" : "Open GitHub",
        group: acts,
        run: () => {
          setOpen(false);
          window.open(profile.githubPrimary, "_blank", "noopener,noreferrer");
        },
      },
    ];

    return [...sectionCommands, ...projectCommands, ...actionCommands];
  }, [locale, navigate]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((command) => command.label.toLowerCase().includes(q));
  }, [commands, query]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((current) => !current);
        window.dispatchEvent(new Event("portfolio:palette"));
      }
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      window.requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % Math.max(1, filtered.length));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => (index - 1 + filtered.length) % Math.max(1, filtered.length));
    } else if (event.key === "Enter") {
      event.preventDefault();
      filtered[activeIndex]?.run();
    }
  };

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 z-40 hidden items-center gap-2 rounded-full border border-[var(--color-line)] bg-[var(--color-surface)] px-3.5 py-2.5 text-sm shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-line-strong)] sm:flex"
        aria-label="Open command palette"
      >
        <Icon name="search" className="size-3.5 text-[var(--color-ink-faint)]" />
        <span className="text-[var(--color-ink-soft)]">
          {locale === "th" ? "ค้นหา" : "Search"}
        </span>
        <kbd className="rounded border border-[var(--color-line)] bg-[var(--color-surface-muted)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--color-ink-faint)]">
          Ctrl K
        </kbd>
      </button>
    );
  }

  let lastGroup = "";

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[12vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <button
        type="button"
        className="absolute inset-0 cursor-default bg-[var(--color-ink)]/25 backdrop-blur-sm"
        onClick={() => setOpen(false)}
        aria-label="Close command palette"
      />

      <div className="animate-[pop-in_0.18s_var(--ease-out-soft)_both] relative w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] shadow-[var(--shadow-pop)]">
        <div className="flex items-center gap-3 border-b border-[var(--color-line)] px-4">
          <Icon name="search" className="size-4 text-[var(--color-ink-faint)]" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={onKeyDown}
            placeholder={locale === "th" ? "ค้นหาโปรเจกต์หรือหัวข้อ…" : "Search projects or sections…"}
            className="h-12 flex-1 bg-transparent text-[15px] outline-none placeholder:text-[var(--color-ink-faint)]"
            aria-label="Search commands"
          />
          <kbd className="rounded border border-[var(--color-line)] bg-[var(--color-surface-muted)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--color-ink-faint)]">
            ESC
          </kbd>
        </div>

        <ul className="max-h-[52vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <li className="px-3 py-8 text-center text-sm text-[var(--color-ink-faint)]">
              {locale === "th" ? "ไม่พบคำที่ค้นหา" : "No matches found"}
            </li>
          ) : null}

          {filtered.map((command, index) => {
            const showGroup = command.group !== lastGroup;
            lastGroup = command.group;
            const isActive = index === activeIndex;

            return (
              <li key={command.id}>
                {showGroup ? (
                  <p className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--color-ink-faint)]">
                    {command.group}
                  </p>
                ) : null}
                <button
                  type="button"
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={command.run}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors duration-100 ${
                    isActive
                      ? "bg-[var(--color-accent-soft)] text-[var(--color-accent-strong)]"
                      : "text-[var(--color-ink-soft)] hover:bg-[var(--color-surface-muted)]"
                  }`}
                >
                  <span className="flex-1 truncate">{command.label}</span>
                  {command.hint ? (
                    <span className="rounded-full bg-[var(--color-success-soft)] px-2 py-0.5 font-mono text-[10px] text-[var(--color-success)]">
                      {command.hint}
                    </span>
                  ) : null}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-4 border-t border-[var(--color-line)] px-4 py-2.5 font-mono text-[10px] text-[var(--color-ink-faint)]">
          <span>↑↓ {locale === "th" ? "เลื่อน" : "navigate"}</span>
          <span>↵ {locale === "th" ? "เลือก" : "select"}</span>
          <span className="ml-auto">{filtered.length} results</span>
        </div>
      </div>
    </div>
  );
}