import { useLocale } from "~/context/locale";
import { education, profile, strengths } from "~/data/profile";
import { BentoCard, CardLabel } from "~/components/bento/BentoCard";
import { Icon, SectionHeading } from "~/components/ui/Icon";
import { Reveal } from "~/components/ui/Reveal";

export function AboutSection() {
  const { t, locale } = useLocale();

  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24">
      <Reveal>
        <SectionHeading
          index="03"
          eyebrow={locale === "th" ? "เกี่ยวกับผม" : "About"}
          title={locale === "th" ? "ทำความรู้จริง ด้วยงานจริง" : "Learning by shipping"}
        />
      </Reveal>

      <div className="bento-grid">
        {/* ข้อความแนะนำ */}
        <Reveal className="col-span-12 lg:col-span-7">
          <BentoCard className="flex h-full flex-col p-7 sm:p-8">
            <CardLabel>{locale === "th" ? "แนะนำตัว" : "Introduction"}</CardLabel>
            <p className="mt-4 text-[15px] leading-relaxed text-[var(--color-ink-soft)]">
              {t(profile.intro)}
            </p>

            <ul className="mt-6 space-y-3 border-t border-[var(--color-line)] pt-5">
              <li className="flex items-center gap-2.5 text-[13px] text-[var(--color-ink-soft)]">
                <Icon name="pin" className="size-4 text-[var(--color-ink-faint)]" />
                {t(profile.location)}
              </li>
              <li className="flex items-center gap-2.5 text-[13px] text-[var(--color-ink-soft)]">
                <Icon name="mail" className="size-4 text-[var(--color-ink-faint)]" />
                {profile.email}
              </li>
              {profile.phone ? (
                <li className="flex items-center gap-2.5 text-[13px] text-[var(--color-ink-soft)]">
                  <Icon name="phone" className="size-4 text-[var(--color-ink-faint)]" />
                  {profile.phone}
                </li>
              ) : null}
              <li className="flex items-center gap-2.5 text-[13px] text-[var(--color-ink-soft)]">
                <Icon name="github" className="size-4 text-[var(--color-ink-faint)]" />
                {profile.githubPrimary.replace("https://github.com/", "@")}
              </li>
            </ul>
          </BentoCard>
        </Reveal>

        {/* จุดแข็ง 3 ข้อ */}
        <Reveal delay={90} className="col-span-12 lg:col-span-5">
          <div className="flex h-full flex-col gap-3">
            {strengths.map((strength, index) => (
              <BentoCard key={strength.title.en} className="flex-1 p-5">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-lg bg-[var(--color-accent-soft)] font-mono text-[11px] font-semibold text-[var(--color-accent-strong)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-[14px] font-semibold tracking-tight">{t(strength.title)}</h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-[var(--color-ink-soft)]">
                      {t(strength.body)}
                    </p>
                  </div>
                </div>
              </BentoCard>
            ))}
          </div>
        </Reveal>

        {/* การศึกษา */}
        <Reveal delay={140} className="col-span-12">
          <BentoCard className="p-7 sm:p-8">
            <CardLabel>{locale === "th" ? "การศึกษา" : "Education"}</CardLabel>
            <div className="mt-5 grid gap-5 sm:grid-cols-[1fr_auto]">
              <div>
                <h3 className="text-lg font-semibold tracking-tight">{t(education[0].school)}</h3>
                <p className="mt-1 text-[14px] text-[var(--color-ink-soft)]">{t(education[0].degree)}</p>
                <p className="mt-3 max-w-2xl text-[13px] leading-relaxed text-[var(--color-ink-soft)]">
                  {t(education[0].detail)}
                </p>
              </div>
              <div className="flex flex-col gap-1.5 text-left sm:text-right">
                <span className="font-mono text-[13px] font-medium text-[var(--color-ink)]">
                  {t(education[0].period)}
                </span>
                {education[0].gpa ? (
                  <span className="font-mono text-[12px] font-medium text-[var(--color-accent-strong)]">
                    {t(education[0].gpa)}
                  </span>
                ) : null}
                <span className="text-[12px] text-[var(--color-ink-faint)]">
                  {t(education[0].location)}
                </span>
              </div>
            </div>
          </BentoCard>
        </Reveal>
      </div>
    </section>
  );
}