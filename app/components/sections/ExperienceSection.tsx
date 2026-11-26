import { useLocale } from "~/context/locale";
import { experience } from "~/data/profile";
import { BentoCard, CardLabel } from "~/components/bento/BentoCard";
import { SectionHeading } from "~/components/ui/Icon";
import { Reveal } from "~/components/ui/Reveal";

export function ExperienceSection() {
  const { t, locale } = useLocale();

  const workingSteps =
    locale === "th"
      ? [
          "อ่านโจทย์และโค้ดเดิมให้ครบก่อนแตะแก้อะไร",
          "แบ่งงานเป็นขั้นเล็ก ๆ แล้ว commit ทีละก้อนที่ใช้งานได้",
          "เขียน test กับ logic ที่คิดว่าจะพังบ่อยก่อน",
          "ทำ README ให้คนอื่นรันต่อได้ภายใน 5 นาที",
        ]
      : [
          "Read the whole ticket and the existing code before changing anything",
          "Break work into small steps and commit something runnable each time",
          "Test the logic I think is most likely to break first",
          "Write a README so the next person can run it in five minutes",
        ];

  return (
    <section
      id="experience"
      className="scroll-mt-24 border-y border-[var(--color-line)] bg-[var(--color-surface)]"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHeading
            index="04"
            eyebrow={locale === "th" ? "ประสบการณ์" : "Experience"}
            title={locale === "th" ? "สิ่งที่ผมทำมา" : "What I have done so far"}
            description={
              locale === "th"
                ? "ผมยังอยู่ในช่วงเริ่มต้น แต่ได้ลงมือทำงานจริงและ deploy งานจริงมาแล้ว ไม่ใช่แค่เรียนในห้องเรียน"
                : "I am early in my career, but the work so far has been shipped and deployed — not just classroom exercises."
            }
          />
        </Reveal>

        <div className="bento-grid">
          {experience.map((item, index) => (
            <Reveal key={item.role.en} delay={index * 90} className="col-span-12">
              <BentoCard as="article" className="p-7 sm:p-8">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight">{t(item.role)}</h3>
                    <p className="mt-1 text-[14px] text-[var(--color-accent-strong)]">{t(item.org)}</p>
                  </div>
                  <span className="shrink-0 font-mono text-[13px] text-[var(--color-ink-faint)]">
                    {t(item.period)}
                  </span>
                </div>

                <ul className="mt-6 space-y-3.5">
                  {item.points.map((point) => (
                    <li key={point.en} className="flex gap-3">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                      <p className="text-[14px] leading-relaxed text-[var(--color-ink-soft)]">
                        {t(point)}
                      </p>
                    </li>
                  ))}
                </ul>
              </BentoCard>
            </Reveal>
          ))}

          <Reveal delay={140} className="col-span-12 md:col-span-6">
            <BentoCard className="flex h-full flex-col p-6">
              <CardLabel>{locale === "th" ? "สิ่งที่ผมมองหา" : "What I am looking for"}</CardLabel>
              <p className="mt-4 text-[14px] leading-relaxed text-[var(--color-ink-soft)]">
                {locale === "th"
                  ? "ทีมที่ให้ feedback ตรง ๆ ให้โอกาสแก้โค้ดของจริง และมีคนพร้อมช่วยเมื่อผมติด ผมพร้อมทำงานหนักและเรียนรู้เร็ว"
                  : "A team that gives direct feedback, lets me work on real code, and has someone to ask when I get stuck. I am ready to do the work and learn quickly."}
              </p>
            </BentoCard>
          </Reveal>

          <Reveal delay={180} className="col-span-12 md:col-span-6">
            <BentoCard className="flex h-full flex-col p-6">
              <CardLabel>{locale === "th" ? "วิธีทำงานของผม" : "How I work"}</CardLabel>
              <ol className="mt-4 space-y-2.5">
                {workingSteps.map((step, index) => (
                  <li
                    key={step}
                    className="flex gap-3 text-[13px] leading-relaxed text-[var(--color-ink-soft)]"
                  >
                    <span className="font-mono text-[11px] text-[var(--color-accent)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </BentoCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}