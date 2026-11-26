import { useCallback, useEffect, useRef, useState } from "react";
import { useToast } from "~/components/ui/Toast";
import { useLocale } from "~/context/locale";

type AchievementId = "scrolled" | "terminal" | "palette" | "konami";

const ACHIEVEMENTS: { id: AchievementId; th: string; en: string }[] = [
  { id: "scrolled", th: "เลื่อนดูจนจบ", en: "Read the whole page" },
  { id: "terminal", th: "เปิดเทอร์มินัล", en: "Opened the terminal" },
  { id: "palette", th: "ใช้คำสั่งค้นหา", en: "Used the command palette" },
  { id: "konami", th: "พบรหัสลับ", en: "Found the secret code" },
];

const STORAGE_KEY = "portfolio-achievements";

export function AchievementTracker() {
  const [unlocked, setUnlocked] = useState<Set<AchievementId>>(new Set());
  const [expanded, setExpanded] = useState(false);
  const { show } = useToast();
  const { locale } = useLocale();

  /**
   * เก็บสถานะล่าสุดไว้ใน ref เพื่อให้ตรวจว่าเคยปลดล็อกแล้วหรือยังได้ทันที
   * โดยไม่ต้องรอ React อัปเดต state — สำคัญ เพราะถ้าเรียก show() จาก
   * ภายใน updater ของ setState React จะเตือนว่า
   * "Cannot update a component while rendering a different component"
   */
  const unlockedRef = useRef<Set<AchievementId>>(new Set());
  const localeRef = useRef(locale);
  localeRef.current = locale;

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = new Set(JSON.parse(stored) as AchievementId[]);
        unlockedRef.current = parsed;
        setUnlocked(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  const unlock = useCallback(
    (id: AchievementId) => {
      if (unlockedRef.current.has(id)) return;

      const next = new Set(unlockedRef.current).add(id);
      unlockedRef.current = next;

      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]));
      } catch {
        // ignore
      }

      setUnlocked(next);

      // แจ้งเตือนนอก updater ของ setState — ปลอดภัยแล้ว
      const achievement = ACHIEVEMENTS.find((item) => item.id === id);
      if (achievement) {
        show(
          localeRef.current === "th"
            ? `ปลดล็อก: ${achievement.th}`
            : `Achievement unlocked: ${achievement.en}`,
        );
      }
    },
    [show],
  );

  useEffect(() => {
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable > 0 && window.scrollY / scrollable > 0.92) {
        unlock("scrolled");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [unlock]);

  useEffect(() => {
    const onTerminal = () => unlock("terminal");
    const onPalette = () => unlock("palette");
    const onKonami = () => unlock("konami");
    window.addEventListener("portfolio:terminal", onTerminal);
    window.addEventListener("portfolio:palette", onPalette);
    window.addEventListener("portfolio:konami", onKonami);
    return () => {
      window.removeEventListener("portfolio:terminal", onTerminal);
      window.removeEventListener("portfolio:palette", onPalette);
      window.removeEventListener("portfolio:konami", onKonami);
    };
  }, [unlock]);

  if (unlocked.size === 0) return null;

  return (
    <div className="fixed bottom-5 left-5 z-40 hidden sm:block">
      <button
        type="button"
        onClick={() => setExpanded((value) => !value)}
        className="flex items-center gap-2 rounded-full border border-[var(--color-line)] bg-[var(--color-surface)] px-3 py-2 text-sm shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-line-strong)]"
        aria-expanded={expanded}
        aria-label="Achievements"
      >
        <span className="font-mono text-[11px] font-semibold tabular-nums text-[var(--color-accent-strong)]">
          {unlocked.size}/{ACHIEVEMENTS.length}
        </span>
        <span className="text-[12px] text-[var(--color-ink-soft)]">
          {locale === "th" ? "ความสำเร็จ" : "achievements"}
        </span>
      </button>

      {expanded ? (
        <div className="animate-[pop-in_0.18s_var(--ease-out-soft)_both] absolute bottom-14 left-0 w-64 rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-3 shadow-[var(--shadow-pop)]">
          <p className="px-1 pb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--color-ink-faint)]">
            {locale === "th" ? "ความสำเร็จ" : "Achievements"}
          </p>
          <ul className="space-y-1">
            {ACHIEVEMENTS.map((achievement) => {
              const isUnlocked = unlocked.has(achievement.id);
              return (
                <li
                  key={achievement.id}
                  className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] transition-colors ${
                    isUnlocked
                      ? "text-[var(--color-ink)]"
                      : "text-[var(--color-ink-faint)] opacity-50"
                  }`}
                >
                  <span
                    className={`flex size-4 shrink-0 items-center justify-center rounded-full ${
                      isUnlocked
                        ? "bg-[var(--color-success-soft)] text-[var(--color-success)]"
                        : "bg-[var(--color-surface-muted)]"
                    }`}
                  >
                    {isUnlocked ? (
                      <svg
                        viewBox="0 0 24 24"
                        className="size-2.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                      >
                        <path d="m5 12.5 4.5 4.5L19 7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ) : null}
                  </span>
                  {locale === "th" ? achievement.th : achievement.en}
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
