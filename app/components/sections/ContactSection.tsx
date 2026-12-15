import { useState } from "react";
import { useLocale } from "~/context/locale";
import { contactLinks, profile } from "~/data/profile";
import { BentoCard, CardLabel } from "~/components/bento/BentoCard";
import { Icon, SectionHeading } from "~/components/ui/Icon";
import { Reveal } from "~/components/ui/Reveal";
import { useToast } from "~/components/ui/Toast";

export function ContactSection() {
  const { locale } = useLocale();
  const { show } = useToast();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      show(locale === "th" ? "คัดลอกอีเมลแล้ว" : "Email copied to clipboard");
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24"
    >
      <Reveal>
        <SectionHeading
          index="05"
          eyebrow={locale === "th" ? "ติดต่อ" : "Contact"}
          title={locale === "th" ? "สนใจร่วมงานกันไหม" : "Want to work together?"}
          description={
            locale === "th"
              ? "ยินดีฟังเรื่องโอกาสงานประจำ งานฟรีแลนซ์ หรือโปรเจกต์ที่ต้องการคนช่วยเรื่องร้านค้าออนไลน์ ตอบกลับภายใน 1-2 วัน"
              : "Happy to hear about full-time roles, freelance work, or projects that need help with online ordering. I reply within a day or two."
          }
        />
      </Reveal>

      <div className="bento-grid">
        <Reveal className="col-span-12 lg:col-span-7">
          <BentoCard className="flex h-full flex-col justify-between p-7 sm:p-9">
            <div>
              <CardLabel>{locale === "th" ? "ส่งอีเมล" : "Send an email"}</CardLabel>
              <p className="mt-4 font-mono text-lg font-semibold tracking-tight sm:text-xl">
                {profile.email}
              </p>
              <p className="mt-3 max-w-md text-[13px] leading-relaxed text-[var(--color-ink-soft)]">
                {locale === "th"
                  ? "ถ้าคุณอยู่ระหว่างการคัดกรอง เขียนบอกผมได้เลยว่าต้องการโปรเจกต์แบบไหน ผมจะเตรียมให้ดูก่อน"
                  : "If you are mid-interview, tell me what you are building and I will walk you through the relevant project first."}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-2.5">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--color-ink)] px-4 py-2.5 text-sm font-medium text-[var(--color-canvas)] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <Icon name="mail" className="size-4" />
                {locale === "th" ? "เปิดโปรแกรมอีเมล" : "Open mail app"}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--color-line-strong)] px-4 py-2.5 text-sm font-medium transition-colors duration-200 hover:bg-[var(--color-surface-muted)]"
              >
                <Icon name={copied ? "check" : "copy"} className="size-4" />
                {copied
                  ? locale === "th"
                    ? "คัดลอกแล้ว"
                    : "Copied"
                  : locale === "th"
                    ? "คัดลอกอีเมล"
                    : "Copy email"}
              </button>
              <a
                href={profile.resumeUrl}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--color-line-strong)] px-4 py-2.5 text-sm font-medium transition-colors duration-200 hover:bg-[var(--color-surface-muted)]"
              >
                <Icon name="download" className="size-4" />
                CV
              </a>
            </div>
          </BentoCard>
        </Reveal>

        <Reveal delay={90} className="col-span-12 lg:col-span-5">
          <BentoCard className="flex h-full flex-col p-7 sm:p-8">
            <CardLabel>{locale === "th" ? "ช่องทางอื่น" : "Elsewhere"}</CardLabel>
            <ul className="mt-5 flex-1 space-y-2">
              {contactLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    target={link.id === "email" ? undefined : "_blank"}
                    rel="noreferrer noopener"
                    className="group flex items-center gap-3 rounded-xl border border-[var(--color-line)] bg-[var(--color-surface-muted)] px-4 py-3.5 transition-all duration-200 hover:border-[var(--color-line-strong)] hover:bg-[var(--color-surface)]"
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[var(--color-surface)] text-[var(--color-ink-soft)] shadow-[var(--shadow-card)] transition-colors duration-200 group-hover:text-[var(--color-accent)]">
                      <Icon name={link.icon} className="size-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[13px] font-medium">{link.label}</span>
                      <span className="block truncate font-mono text-[11px] text-[var(--color-ink-faint)]">
                        {link.handle}
                      </span>
                    </span>
                    <Icon
                      name="external"
                      className="ml-auto size-3.5 text-[var(--color-ink-faint)] transition-opacity duration-200 group-hover:opacity-100 sm:opacity-0"
                    />
                  </a>
                </li>
              ))}
            </ul>

            <p className="mt-6 border-t border-[var(--color-line)] pt-5 text-[12px] leading-relaxed text-[var(--color-ink-faint)]">
              {locale === "th"
                ? "เวลาตอบกลับ: จันทร์ – ศุกร์ 9:00–18:00 (ICT)"
                : "Response time: Mon–Fri, 9:00–18:00 (ICT)"}
            </p>
          </BentoCard>
        </Reveal>
      </div>
    </section>
  );
}