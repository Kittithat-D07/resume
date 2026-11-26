import { Link } from "react-router";
import { useLocale } from "~/context/locale";
import { featuredProjects, gridProjects, type Project } from "~/data/projects";
import { BentoCard, CardLabel } from "~/components/bento/BentoCard";
import { Badge, Icon, SectionHeading } from "~/components/ui/Icon";
import { Reveal } from "~/components/ui/Reveal";

export function ProjectsSection() {
  const { locale } = useLocale();

  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24">
      <Reveal>
        <SectionHeading
          index="01"
          eyebrow={locale === "th" ? "ผลงาน" : "Selected work"}
          title={locale === "th" ? "สิ่งที่ผมสร้าง" : "What I have built"}
          description={
            locale === "th"
              ? "สองโปรเจกต์หลักที่ผมทำเองทั้งหมด ตั้งแต่ออกแบบ schema จนถึง deploy ขึ้นใช้งานจริง พร้อมลิงก์เข้าใช้งานและซอร์สโค้ด"
              : "Two flagship projects I designed, built, and shipped myself — schema to production, with live links and public source."
          }
        />
      </Reveal>

      <div className="bento-grid">
        {featuredProjects.map((project, index) => (
          <Reveal
            key={project.slug}
            delay={index * 90}
            className={index === 0 ? "col-span-12" : "col-span-12 lg:col-span-6"}
          >
            <FeaturedProjectCard project={project} />
          </Reveal>
        ))}

        {gridProjects.map((project, index) => (
          <Reveal
            key={project.slug}
            delay={index * 70}
            className="col-span-12 sm:col-span-6 lg:col-span-4"
          >
            <CompactProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function FeaturedProjectCard({ project }: { project: Project }) {
  const { t, locale } = useLocale();

  return (
    <BentoCard as="article" interactive className="group flex h-full flex-col p-7 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2.5">
            <CardLabel>{String(project.year)}</CardLabel>
            {project.isLive ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-success-soft)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--color-success)]">
                <span className="size-1.5 rounded-full bg-[var(--color-success)]" />
                LIVE
              </span>
            ) : null}
          </div>
          <h3 className="mt-2 text-xl font-bold tracking-tight sm:text-2xl">
            <Link to={`/projects/${project.slug}`} className="after:absolute after:inset-0">
              {t(project.title)}
            </Link>
          </h3>
          <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-[var(--color-ink-soft)]">
            {t(project.summary)}
          </p>
        </div>

        <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-[var(--color-line)] text-[var(--color-ink-faint)] transition-all duration-300 group-hover:border-[var(--color-accent)] group-hover:text-[var(--color-accent)]">
          <Icon name="arrow" className="size-4 -rotate-45" />
        </span>
      </div>

      <dl className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-[var(--color-line)] bg-[var(--color-surface-muted)] p-4">
          <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--color-ink-faint)]">
            {locale === "th" ? "ปัญหา" : "Problem"}
          </dt>
          <dd className="mt-1.5 text-[13px] leading-relaxed text-[var(--color-ink-soft)]">
            {t(project.problem).slice(0, 150)}…
          </dd>
        </div>
        <div className="rounded-xl border border-[var(--color-line)] bg-[var(--color-surface-muted)] p-4">
          <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--color-ink-faint)]">
            {locale === "th" ? "วิธีแก้" : "Approach"}
          </dt>
          <dd className="mt-1.5 text-[13px] leading-relaxed text-[var(--color-ink-soft)]">
            {t(project.approach).slice(0, 150)}…
          </dd>
        </div>
        <div className="rounded-xl border border-[var(--color-line)] bg-[var(--color-success-soft)] p-4">
          <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--color-success)]">
            {locale === "th" ? "ผลลัพธ์" : "Result"}
          </dt>
          <dd className="mt-1.5 text-[13px] leading-relaxed text-[var(--color-ink-soft)]">
            {t(project.result).slice(0, 150)}…
          </dd>
        </div>
      </dl>

      <div className="mt-6 flex flex-wrap items-center gap-1.5">
        {project.stack.slice(0, 6).map((tech) => (
          <Badge key={tech} tone="neutral">
            {tech}
          </Badge>
        ))}
        {project.stack.length > 6 ? (
          <Badge tone="outline">+{project.stack.length - 6}</Badge>
        ) : null}
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-6 text-sm">
        {project.repo?.homepage ? (
          <a
            href={project.repo.homepage}
            target="_blank"
            rel="noreferrer noopener"
            className="relative z-10 inline-flex items-center gap-1.5 font-medium text-[var(--color-accent-strong)] transition-colors hover:underline"
          >
            <Icon name="external" className="size-3.5" />
            {locale === "th" ? "เปิดใช้งานจริง" : "Live demo"}
          </a>
        ) : null}
        <a
          href={project.repo?.url ?? "#"}
          target="_blank"
          rel="noreferrer noopener"
          className="relative z-10 inline-flex items-center gap-1.5 text-[var(--color-ink-soft)] transition-colors hover:text-[var(--color-ink)]"
        >
          <Icon name="github" className="size-3.5" />
          {locale === "th" ? "ซอร์สโค้ด" : "Source"}
        </a>
        <Link
          to={`/projects/${project.slug}`}
          className="relative z-10 ml-auto inline-flex items-center gap-1.5 font-medium text-[var(--color-ink-soft)] transition-colors hover:text-[var(--color-ink)]"
        >
          {locale === "th" ? "รายละเอียด" : "Case study"}
          <Icon name="arrow" className="size-3.5" />
        </Link>
      </div>
    </BentoCard>
  );
}

function CompactProjectCard({ project }: { project: Project }) {
  const { t, locale } = useLocale();

  return (
    <BentoCard as="article" interactive className="group flex h-full flex-col p-6">
      <div className="flex items-start justify-between gap-3">
        <CardLabel>{String(project.year)}</CardLabel>
        {project.isLive ? (
          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[var(--color-success)]">
            <span className="size-1.5 rounded-full bg-[var(--color-success)]" />
            LIVE
          </span>
        ) : null}
      </div>

      <h3 className="mt-3 text-base font-semibold leading-snug tracking-tight">
        <Link to={`/projects/${project.slug}`} className="after:absolute after:inset-0">
          {t(project.title)}
        </Link>
      </h3>

      <p className="mt-2 text-[13px] leading-relaxed text-[var(--color-ink-soft)]">
        {t(project.summary)}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.stack.slice(0, 4).map((tech) => (
          <Badge key={tech} tone="neutral">
            {tech}
          </Badge>
        ))}
      </div>

      <div className="mt-auto flex items-center gap-3 pt-5 font-mono text-[11px] text-[var(--color-ink-faint)]">
        {project.commits ? <span>{project.commits} commits</span> : null}
        {project.repo?.url ? (
          <a
            href={project.repo.url}
            target="_blank"
            rel="noreferrer noopener"
            className="relative z-10 ml-auto inline-flex items-center gap-1 transition-colors hover:text-[var(--color-ink)]"
          >
            <Icon name="github" className="size-3.5" />
            {locale === "th" ? "โค้ด" : "code"}
          </a>
        ) : null}
      </div>
    </BentoCard>
  );
}