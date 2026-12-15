import { Link } from "react-router";
import { useLocale } from "~/context/locale";
import { profile } from "~/data/profile";
import { liveProjectCount, totalCommits } from "~/data/projects";
import { BentoCard, CardLabel } from "~/components/bento/BentoCard";
import { Icon } from "~/components/ui/Icon";
import { Reveal } from "~/components/ui/Reveal";
import { GitHubContributionGrid } from "~/components/playful/GitHubContributionGrid";
import { withBase } from "~/utils/base";

export function Hero() {
  const { t, locale } = useLocale();

  const proofChips = [
    {
      th: `${liveProjectCount} โปรเจกต์ที่ deploy แล้ว`,
      en: `${liveProjectCount} live project${liveProjectCount === 1 ? "" : "s"}`,
    },
    { th: `${totalCommits} commits`, en: `${totalCommits} commits` },
    { th: "Next.js + TypeScript + PostgreSQL", en: "Next.js + TypeScript + PostgreSQL" },
    { th: "วิศวกรรมคอมพิวเตอร์ · RMUTP · เกรด 3.52", en: "Computer Engineering · RMUTP · GPA 3.52" },
  ];

  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-32">
      <div
        aria-hidden="true"
        className="micro-grid pointer-events-none absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_at_top,black_10%,transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 size-[36rem] -translate-x-1/2 rounded-full bg-[var(--color-accent)] opacity-[0.07] blur-[120px]"
      />

      <div className="bento-grid mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="col-span-12 lg:col-span-8">
          <BentoCard className="h-full p-6 sm:p-7">
            <div className="flex items-start gap-3.5 sm:gap-4">
              <img
                src={withBase(profile.avatar[locale])}
                alt={`${profile.name.en} — ${profile.role.en}`}
                width={80}
                height={80}
                loading="eager"
                decoding="async"
                className="size-16 shrink-0 rounded-xl border border-[var(--color-line)] object-cover object-center shadow-[var(--shadow-card)] sm:size-[72px]"
              />
              <div className="min-w-0">
                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{t(profile.name)}</h1>
                <p className="mt-1 font-mono text-xs text-[var(--color-accent-strong)] sm:text-[13px]">
                  {t(profile.role)}
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[var(--color-ink-soft)] sm:text-base">
              {t(profile.tagline)}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-[var(--color-ink)] px-3.5 py-2 text-xs font-medium text-[var(--color-canvas)] transition-transform duration-200 hover:-translate-y-0.5 sm:px-4 sm:py-2.5 sm:text-sm"
              >
                {locale === "th" ? "ดูผลงาน" : "View work"}
                <Icon name="arrow" className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 sm:size-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--color-line-strong)] px-3.5 py-2 text-xs font-medium transition-colors duration-200 hover:bg-[var(--color-surface-muted)] sm:px-4 sm:py-2.5 sm:text-sm"
              >
                {locale === "th" ? "ติดต่อผม" : "Get in touch"}
              </a>
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--color-line-strong)] px-3.5 py-2 text-xs font-medium transition-colors duration-200 hover:bg-[var(--color-surface-muted)] sm:px-4 sm:py-2.5 sm:text-sm"
              >
                <Icon name="download" className="size-3.5 sm:size-4" />
                {locale === "th" ? "ดูเรซูเม่ (PDF)" : "View résumé (PDF)"}
              </a>
            </div>
          </BentoCard>
        </Reveal>

        <Reveal delay={80} className="col-span-12 sm:col-span-6 lg:col-span-4">
          <BentoCard className="flex h-full flex-col justify-between p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <CardLabel>{locale === "th" ? "สถานะ" : "Status"}</CardLabel>
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-[pulse-dot_2.4s_ease-in-out_infinite] rounded-full bg-[var(--color-success)]" />
                <span className="relative inline-flex size-2 rounded-full bg-[var(--color-success)]" />
              </span>
            </div>

            <p className="mt-3 text-xs font-medium leading-snug text-[var(--color-ink)] sm:text-sm">
              {t(profile.availability)}
            </p>

            <ul className="mt-4 space-y-1.5 border-t border-[var(--color-line)] pt-3 sm:space-y-2 sm:pt-4">
              <li className="flex items-center gap-1.5 text-xs text-[var(--color-ink-soft)] sm:gap-2 sm:text-[13px]">
                <Icon name="pin" className="size-3 text-[var(--color-ink-faint)] sm:size-3.5" />
                {t(profile.location)}
              </li>
              {profile.interestedIn[locale].slice(0, 2).map((role) => (
                <li key={role} className="flex items-center gap-1.5 text-xs text-[var(--color-ink-soft)] sm:gap-2 sm:text-[13px]">
                  <span className="size-1 rounded-full bg-[var(--color-accent)] sm:size-1.5" />
                  {role}
                </li>
              ))}
            </ul>
          </BentoCard>
        </Reveal>

        <Reveal delay={140} className="col-span-12 sm:col-span-6 lg:col-span-4">
          <BentoCard className="flex h-full flex-col p-5 sm:p-6">
            <CardLabel>{locale === "th" ? "หลักฐาน" : "Proof"}</CardLabel>
            <ul className="mt-3 flex flex-wrap gap-1.5 sm:gap-2">
              {proofChips.map((chip) => (
                <li
                  key={chip.en}
                  className="rounded-full border border-[var(--color-line)] bg-[var(--color-surface-muted)] px-2 py-0.5 font-mono text-[10px] leading-tight text-[var(--color-ink-soft)] sm:px-2.5 sm:py-1 sm:text-[11px]"
                >
                  {locale === "th" ? chip.th : chip.en}
                </li>
              ))}
            </ul>
            <p className="mt-auto pt-4 text-xs leading-relaxed text-[var(--color-ink-soft)] sm:pt-5 sm:text-[13px]">
              {locale === "th"
                ? "ทุกโปรเจกต์ด้านล่างมีลิงก์เข้าใช้งานจริง ดูโค้ดได้ และอ่าน README ภาษาอังกฤษได้"
                : "Every project below has a live link, public source, and an English README you can skim."}
            </p>
          </BentoCard>
        </Reveal>

        <Reveal delay={200} className="col-span-12 sm:col-span-6 lg:col-span-4">
          <BentoCard className="flex h-full flex-col p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <CardLabel>GitHub</CardLabel>
              <a
                href={profile.githubPrimary}
                target="_blank"
                rel="noreferrer noopener"
                className="text-[var(--color-ink-faint)] transition-colors hover:text-[var(--color-ink)]"
                aria-label="Open GitHub profile"
              >
                <Icon name="external" className="size-3 sm:size-3.5" />
              </a>
            </div>

            <div className="mt-3 sm:mt-4">
              <GitHubContributionGrid />
            </div>

            <div className="mt-auto flex items-end justify-between pt-4 sm:pt-5">
              <div>
                <p className="font-mono text-lg font-bold tabular-nums text-[var(--color-ink)] sm:text-xl">
                  {totalCommits}
                </p>
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--color-ink-faint)] sm:text-[10px]">
                  commits
                </p>
              </div>
              <Link
                to="/#work"
                className="font-mono text-[10px] text-[var(--color-accent-strong)] transition-colors hover:underline sm:text-[11px]"
              >
                {locale === "th" ? "ดูทั้งหมด →" : "see all →"}
              </Link>
            </div>
          </BentoCard>
        </Reveal>
      </div>
    </section>
  );
}