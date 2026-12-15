import { useEffect, useRef, useState } from "react";
import { useLocale } from "~/context/locale";
import { profile } from "~/data/profile";
import { visibleProjects, liveProjectCount, totalCommits } from "~/data/projects";
import { Icon } from "~/components/ui/Icon";

type Line = { kind: "input" | "output" | "error" | "system"; text: string };

export function TerminalEasterEgg() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [lines, setLines] = useState<Line[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [confetti, setConfetti] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { locale } = useLocale();

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const isToggle =
        (event.ctrlKey && event.key === "`") || (event.metaKey && event.key === "`");
      if (isToggle) {
        event.preventDefault();
        setOpen((current) => !current);
        window.dispatchEvent(new Event("portfolio:terminal"));
        return;
      }
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) {
      setLines([
        {
          kind: "system",
          text:
            locale === "th"
              ? "พิมพ์ `help` เพื่อดูคำสั่งที่ใช้ได้"
              : "Type `help` to see available commands",
        },
      ]);
      window.requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open, locale]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [lines]);

  const runCommand = (raw: string) => {
    const command = raw.trim().toLowerCase();
    const push = (line: Line) => setLines((current) => [...current, line]);

    if (!command) return;

    push({ kind: "input", text: raw });

    switch (command) {
      case "help": {
        push({
          kind: "output",
          text:
            locale === "th"
              ? "คำสั่ง: help, about, neofetch, cat resume.txt, ls, skills, contact, whoami, clear, exit"
              : "commands: help, about, neofetch, cat resume.txt, ls, skills, contact, whoami, clear, exit",
        });
        break;
      }
      case "about": {
        push({ kind: "output", text: `${profile.name.en} — ${profile.role.en}` });
        push({ kind: "output", text: profile.tagline.en });
        break;
      }
      case "neofetch": {
        const output = [
          `        ${profile.name.en}`,
          `        ${"-".repeat(profile.name.en.length)}`,
          "OS      : Web Browser",
          "Host    : Vercel",
          "Shell   : portfolio-sh",
          `Uptime  : since ${new Date().getFullYear()}`,
          `Projects: ${visibleProjects.length} (${liveProjectCount} live)`,
          `Commits : ${totalCommits}`,
          "Stack   : React Router, Vite, TypeScript",
          "Memory  : ∞ coffee",
        ];
        for (const line of output) push({ kind: "output", text: line });
        break;
      }
      case "cat resume.txt":
      case "cat resume": {
        push({ kind: "output", text: `${profile.name.en} — ${profile.role.en}` });
        push({ kind: "output", text: `Email: ${profile.email}` });
        push({ kind: "output", text: `GitHub: ${profile.githubPrimary}` });
        push({ kind: "output", text: `Location: ${profile.location.en}` });
        break;
      }
      case "ls":
      case "ls projects": {
        for (const project of visibleProjects) {
          push({
            kind: "output",
            text: `${project.slug.padEnd(24)} ${project.stack.slice(0, 3).join(", ")}`,
          });
        }
        break;
      }
      case "skills": {
        push({
          kind: "output",
          text: "Next.js · React · TypeScript · PostgreSQL · Supabase · Prisma · Docker · Tailwind",
        });
        break;
      }
      case "contact": {
        push({ kind: "output", text: `Email: ${profile.email}` });
        push({ kind: "output", text: `LinkedIn: ${profile.linkedin}` });
        break;
      }
      case "whoami": {
        push({ kind: "output", text: `${profile.name.en} (${profile.location.en})` });
        break;
      }
      case "sudo hire me": {
        push({ kind: "output", text: "[sudo] password for kittithat: ********" });
        push({ kind: "output", text: "hiring sequence initiated — thank you for considering me!" });
        setConfetti(true);
        window.setTimeout(() => setConfetti(false), 2200);
        break;
      }
      case "clear": {
        setLines([]);
        break;
      }
      case "exit":
      case "quit": {
        setOpen(false);
        break;
      }
      default: {
        push({
          kind: "error",
          text:
            locale === "th"
              ? `ไม่รู้จักคำสั่ง "${command}" — ลองพิมพ์ help`
              : `command not found: ${command} — try help`,
        });
      }
    }
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      const value = input;
      setHistory((current) => [...current, value]);
      setHistoryIndex(-1);
      setInput("");
      runCommand(value);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setHistoryIndex((index) => {
        if (history.length === 0) return index;
        const next = index === -1 ? history.length - 1 : Math.max(0, index - 1);
        setInput(history[next]);
        return next;
      });
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      setHistoryIndex((index) => {
        if (index === -1) return -1;
        const next = index + 1;
        if (next >= history.length) {
          setInput("");
          return -1;
        }
        setInput(history[next]);
        return next;
      });
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex size-9 items-center justify-center rounded-full border border-[var(--color-line)] transition-colors duration-200 hover:border-[var(--color-line-strong)] hover:bg-[var(--color-surface-muted)]"
        aria-label={locale === "th" ? "เปิดเทอร์มินัล" : "Open terminal"}
        title={locale === "th" ? "เปิดเทอร์มินัล (Ctrl+`)" : "Open terminal (Ctrl+`)"}
      >
        <Icon name="terminal" className="size-4" />
      </button>

      {confetti ? <ConfettiBurst /> : null}

      {open ? (
        <div
          className="fixed inset-0 z-[70] flex items-end justify-center p-4 sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-label="Terminal"
        >
          <button
            type="button"
            className="absolute inset-0 cursor-default bg-[var(--color-ink)]/30 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-label="Close terminal"
          />

          <div className="animate-[pop-in_0.18s_var(--ease-out-soft)_both] relative flex h-[70vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[var(--color-line-strong)] bg-[#12100e] shadow-[var(--shadow-pop)]">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
              <span className="size-2.5 rounded-full bg-[#ff5f57]" />
              <span className="size-2.5 rounded-full bg-[#febc2e]" />
              <span className="size-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-2 font-mono text-[11px] text-white/40">
                {locale === "th" ? "เทอร์มินัล — พิมพ์ help" : "terminal — type help"}
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="ml-auto text-white/40 transition-colors hover:text-white/80"
                aria-label="Close"
              >
                <Icon name="close" className="size-4" />
              </button>
            </div>

            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto px-4 py-3 font-mono text-[13px] leading-relaxed"
            >
              {lines.map((line, index) => (
                <div
                  key={index}
                  className={
                    line.kind === "input"
                      ? "text-white/90"
                      : line.kind === "error"
                        ? "text-[#ff8a80]"
                        : line.kind === "system"
                          ? "text-white/35"
                          : "text-[#9ccc65]"
                  }
                >
                  {line.kind === "input" ? (
                    <>
                      <span className="text-[#4fc3f7]">❯ </span>
                      {line.text}
                    </>
                  ) : (
                    line.text
                  )}
                </div>
              ))}

              <div className="flex items-center gap-2">
                <span className="text-[#4fc3f7]">❯</span>
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={onKeyDown}
                  className="flex-1 bg-transparent text-white/90 outline-none"
                  aria-label="Terminal input"
                  autoComplete="off"
                  spellCheck={false}
                />
                <span className="inline-block h-4 w-2 animate-[blink_1.1s_steps(2,start)_infinite] bg-[#4fc3f7]" />
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

function ConfettiBurst() {
  const colors = ["#4f46e5", "#059669", "#f59e0b", "#ec4899", "#3b82f6"];
  const pieces = Array.from({ length: 34 }, (_, index) => ({
    id: index,
    left: 50 + (Math.random() - 0.5) * 60,
    delay: Math.random() * 0.4,
    duration: 1.1 + Math.random() * 0.9,
    color: colors[index % colors.length],
    size: 5 + Math.random() * 5,
    rotation: Math.random() * 360,
  }));

  return (
    <div className="pointer-events-none fixed inset-0 z-[80] overflow-hidden" aria-hidden="true">
      {pieces.map((piece) => (
        <span
          key={piece.id}
          className="absolute top-[-10px] rounded-[1px]"
          style={{
            left: `${piece.left}%`,
            width: `${piece.size}px`,
            height: `${piece.size * 1.6}px`,
            backgroundColor: piece.color,
            transform: `rotate(${piece.rotation}deg)`,
            animation: `confetti-fall ${piece.duration}s ${piece.delay}s ease-in forwards`,
          }}
        />
      ))}
      <style>{`@keyframes confetti-fall {
        0% { transform: translateY(-10px) rotate(0deg); opacity: 1; }
        100% { transform: translateY(92vh) rotate(720deg); opacity: 0; }
      }`}</style>
    </div>
  );
}