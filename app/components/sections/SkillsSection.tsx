import { useLocale } from "~/context/locale";
import { learningNow, skillGroups } from "~/data/skills";
import { topLanguages } from "~/data/projects";
import { BentoCard, CardLabel } from "~/components/bento/BentoCard";
import { SectionHeading } from "~/components/ui/Icon";
import { Reveal } from "~/components/ui/Reveal";

export function SkillsSection() {
  const { t, locale } = useLocale();

  return (
    <section
      id="skills"
      className="scroll-mt-24 border-y border-[var(--color-line)] bg-[var(--color-surface)]"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHeading
            index="02"
            eyebrow={locale === "th" ? "ทักษะ" : "Skills"}
            title={locale === "th" ? "เครื่องมือที่ใช้จริง" : "Tools I actually reach for"}
            description={
              locale === "th"
                ? "แยกเป็นสี่กลุ่มตามการใช้งานจริง ทักษะที่ยังไม่มีโปรเจกต์รองรับจะไม่อยู่ในรายการนี้"
                : "Grouped by how I actually use them. Anything without a project behind it stays off this list."
            }
          />
        </Reveal>

        <div className="bento-grid">
          {skillGroups.map((group, index) => (
            <Reveal
              key={group.id}
              delay={index * 70}
              className={
                index === 0 || index === 1
                  ? "col-span-12 lg:col-span-6"
                  : "col-span-12 sm:col-span-6 lg:col-span-4"
              }
            >
              <BentoCard className="flex h-full flex-col p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-base font-semibold tracking-tight">{t(group.title)}</h3>
                  <span className="font-mono text-[10px] text-[var(--color-ink-faint)]">
                    0{index + 1}
                  </span>
                </div>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--color-ink-soft)]">
                  {t(group.summary)}
                </p>

                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-line)] bg-[var(--color-surface-muted)] px-2.5 py-1 font-mono text-[11px] text-[var(--color-ink-soft)] transition-colors duration-200 hover:border-[var(--color-line-strong)] hover:text-[var(--color-ink)]"
                    >
                      {item.name}
                      <span
                        className="flex gap-px"
                        aria-label={`ระดับ ${item.level} จาก 3`}
                        title={`Level ${item.level}/3`}
                      >
                        {[1, 2, 3].map((level) => (
                          <span
                            key={level}
                            className={`size-1 rounded-[1px] ${
                              level <= item.level
                                ? "bg-[var(--color-accent)]"
                                : "bg-[var(--color-line-strong)]"
                            }`}
                          />
                        ))}
                      </span>
                    </li>
                  ))}
                </ul>
              </BentoCard>
            </Reveal>
          ))}

          <Reveal delay={120} className="col-span-12 sm:col-span-6 lg:col-span-4">
            <BentoCard className="flex h-full flex-col p-6">
              <CardLabel>{locale === "th" ? "จากซอร์สโค้ดจริง" : "From actual source code"}</CardLabel>
              <ul className="mt-5 space-y-3">
                {topLanguages.slice(0, 5).map((lang) => (
                  <li key={lang.name}>
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="text-[var(--color-ink-soft)]">{lang.name}</span>
                      <span className="tabular-nums text-[var(--color-ink-faint)]">{lang.score}</span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[var(--color-surface-muted)]">
                      <div
                        className="h-full rounded-full bg-[var(--color-accent)] transition-[width] duration-700"
                        style={{ width: `${Math.min(100, lang.score)}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-auto pt-5 text-[12px] leading-relaxed text-[var(--color-ink-faint)]">
                {locale === "th"
                  ? "คำนวณจาก byte count ของทุก repo ที่ไม่ใช่ fork"
                  : "Computed from byte counts across every non-fork repository."}
              </p>
            </BentoCard>
          </Reveal>

          <Reveal delay={160} className="col-span-12 sm:col-span-6 lg:col-span-4">
            <BentoCard className="flex h-full flex-col p-6">
              <CardLabel>{locale === "th" ? "กำลังเรียนเพิ่ม" : "Currently learning"}</CardLabel>
              <ul className="mt-5 space-y-2.5">
                {learningNow.map((item) => (
                  <li key={item.name} className="flex items-center justify-between gap-3">
                    <span className="text-[13px] text-[var(--color-ink-soft)]">{item.name}</span>
                    <span className="rounded-full bg-[var(--color-accent-soft)] px-2 py-0.5 font-mono text-[10px] text-[var(--color-accent-strong)]">
                      {t(item.note)}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-auto pt-5 text-[12px] leading-relaxed text-[var(--color-ink-faint)]">
                {locale === "th"
                  ? "ถ้ามีเวลาเรียนรู้เรื่องใหม่ในบทบาทที่คุณอยากได้ ผมอยากรู้เรื่องนั้นมากกว่า"
                  : "If there is something specific you want me to learn for your team, I would rather know that."}
              </p>
            </BentoCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}