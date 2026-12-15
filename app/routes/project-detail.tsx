import type { LoaderFunctionArgs, MetaFunction } from "react-router";
import { Link, useParams } from "react-router";
import { getProject, projects } from "~/data/projects";
import { useLocale } from "~/context/locale";
import { profile } from "~/data/profile";
import { BentoCard, CardLabel } from "~/components/bento/BentoCard";
import { Badge, Icon } from "~/components/ui/Icon";
import { Reveal } from "~/components/ui/Reveal";
import { withBase } from "~/utils/base";
import { SITE_URL } from "~/data/site";

/**
 * โปรเจกต์ที่ถูกซ่อน (showcase: "hidden") หรือ slug ที่ไม่มีอยู่จริง ต้องตอบ 404
 * ไม่ใช่หน้าว่างที่ยังติดชื่อโปรเจกต์ไว้ใน meta/sitemap
 */
export function loader({ params }: LoaderFunctionArgs) {
  if (!params.slug || !getProject(params.slug)) {
    throw new Response("Not Found", { status: 404 });
  }
  return null;
}

export const meta: MetaFunction<{ params: { slug?: string } }> = ({ params }) => {
  const project = params.slug ? getProject(params.slug) : undefined;
  if (!project) {
    return [{ title: "Project not found" }, { name: "robots", content: "noindex" }];
  }

  const title = `${project.title.en} — ${profile.name.en}`;
  const description = project.summary.en;

  return [
    { title },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: `${SITE_URL}/projects/${params.slug}` },
    { property: "og:type", content: "article" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: `${SITE_URL}${withBase(`/og/projects/${params.slug}.png`)}` },
    { property: "og:url", content: `${SITE_URL}/projects/${params.slug}` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:image", content: `${SITE_URL}${withBase(`/og/projects/${params.slug}.png`)}` },
  ];
};

export default function ProjectDetail() {
  const { slug } = useParams();
  const { t, locale } = useLocale();
  const project = slug ? getProject(slug) : undefined;

  if (!project) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-5 px-6 text-center">
        <p className="font-mono text-5xl font-bold text-[var(--color-accent)]">404</p>
        <h1 className="text-2xl font-bold tracking-tight">
          {locale === "th" ? "ไม่พบโปรเจกต์นี้" : "Project not found"}
        </h1>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full bg-[var(--color-ink)] px-4 py-2.5 text-sm font-medium text-[var(--color-canvas)]"
        >
          <Icon name="arrow" className="size-4 rotate-180" />
          {locale === "th" ? "กลับหน้าแรก" : "Back home"}
        </Link>
      </div>
    );
  }

  const related = projects.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <article className="mx-auto max-w-4xl px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
      <nav aria-label="Breadcrumb" className="mb-8">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[var(--color-ink-faint)] transition-colors hover:text-[var(--color-ink)]"
        >
          <Icon name="arrow" className="size-3.5 rotate-180" />
          {locale === "th" ? "กลับหน้าแรก" : "Back home"}
        </Link>
      </nav>

      <header>
        <div className="flex flex-wrap items-center gap-3">
          <CardLabel>{String(project.year)}</CardLabel>
          {project.isLive ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-success-soft)] px-2.5 py-1 font-mono text-[10px] font-medium text-[var(--color-success)]">
              <span className="size-1.5 rounded-full bg-[var(--color-success)]" />
              LIVE
            </span>
          ) : null}
          {project.commits ? (
            <span className="font-mono text-[11px] text-[var(--color-ink-faint)]">
              {project.commits} commits
            </span>
          ) : null}
        </div>

        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{t(project.title)}</h1>
        <p className="mt-3 text-[16px] leading-relaxed text-[var(--color-ink-soft)]">
          {t(project.summary)}
        </p>

        <div className="mt-6 flex flex-wrap gap-2.5">
          {project.repo?.homepage ? (
            <a
              href={project.repo.homepage}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--color-ink)] px-4 py-2.5 text-sm font-medium text-[var(--color-canvas)] transition-transform duration-200 hover:-translate-y-0.5"
            >
              <Icon name="external" className="size-4" />
              {locale === "th" ? "ดูตัวอย่างระบบ" : "View demo"}
            </a>
          ) : null}
          {project.repo?.url ? (
            <a
              href={project.repo.url}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--color-line-strong)] px-4 py-2.5 text-sm font-medium transition-colors duration-200 hover:bg-[var(--color-surface-muted)]"
            >
              <Icon name="github" className="size-4" />
              {locale === "th" ? "ซอร์สโค้ด" : "Source code"}
            </a>
          ) : null}
        </div>
      </header>

      <div className="mt-12 space-y-4">
        <Reveal>
          <BentoCard className="p-7">
            <CardLabel>{locale === "th" ? "ปัญหา" : "The problem"}</CardLabel>
            <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-ink-soft)]">
              {t(project.problem)}
            </p>
          </BentoCard>
        </Reveal>

        <Reveal delay={70}>
          <BentoCard className="p-7">
            <CardLabel>{locale === "th" ? "วิธีแก้" : "The approach"}</CardLabel>
            <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-ink-soft)]">
              {t(project.approach)}
            </p>
          </BentoCard>
        </Reveal>

        <Reveal delay={140}>
          <BentoCard className="border-[var(--color-success)]/25 bg-[var(--color-success-soft)] p-7">
            <CardLabel className="text-[var(--color-success)]">
              {locale === "th" ? "ผลลัพธ์" : "The result"}
            </CardLabel>
            <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-ink-soft)]">
              {t(project.result)}
            </p>
          </BentoCard>
        </Reveal>

        <Reveal delay={210}>
          <BentoCard className="p-7">
            <CardLabel>{locale === "th" ? "สิ่งที่โดดเด่น" : "What makes it work"}</CardLabel>
            <ul className="mt-4 space-y-3.5">
              {project.highlights.map((highlight) => (
                <li key={highlight.en} className="flex gap-3">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                  <p className="text-[14px] leading-relaxed text-[var(--color-ink-soft)]">
                    {t(highlight)}
                  </p>
                </li>
              ))}
            </ul>
          </BentoCard>
        </Reveal>

        <Reveal delay={280}>
          <BentoCard className="p-7">
            <CardLabel>{locale === "th" ? "เทคโนโลยีที่ใช้" : "Stack"}</CardLabel>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <Badge key={tech} tone="neutral">
                  {tech}
                </Badge>
              ))}
            </div>

            {project.languages.length ? (
              <div className="mt-6 border-t border-[var(--color-line)] pt-5">
                <CardLabel>{locale === "th" ? "สัดส่วนโค้ด" : "Code breakdown"}</CardLabel>
                <ul className="mt-3 space-y-2.5">
                  {project.languages.slice(0, 5).map((lang) => (
                    <li key={lang.name}>
                      <div className="flex items-center justify-between font-mono text-[11px]">
                        <span className="text-[var(--color-ink-soft)]">{lang.name}</span>
                        <span className="tabular-nums text-[var(--color-ink-faint)]">
                          {lang.percent}%
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[var(--color-surface-muted)]">
                        <div
                          className="h-full rounded-full bg-[var(--color-accent)]"
                          style={{ width: `${lang.percent}%` }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </BentoCard>
        </Reveal>

        <Reveal delay={350}>
          <BentoCard className="p-7">
            <CardLabel>{locale === "th" ? "สิ่งที่จะทำต่อ" : "What I would do next"}</CardLabel>
            <p className="mt-2 text-[13px] leading-relaxed text-[var(--color-ink-faint)]">
              {locale === "th"
                ? "การรู้ข้อจำกัดของงานตัวเองเป็นสัญญาณว่ามีประสบการณ์กับงานจริง"
                : "Knowing the limits of your own work is a sign of real production experience."}
            </p>
            <ul className="mt-4 space-y-3.5">
              {project.nextSteps.map((step) => (
                <li key={step.en} className="flex gap-3">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--color-line-strong)]" />
                  <p className="text-[14px] leading-relaxed text-[var(--color-ink-soft)]">{t(step)}</p>
                </li>
              ))}
            </ul>
          </BentoCard>
        </Reveal>
      </div>

      {related.length ? (
        <section className="mt-16 border-t border-[var(--color-line)] pt-10">
          <CardLabel>{locale === "th" ? "โปรเจกต์อื่น" : "Other projects"}</CardLabel>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug}>
                <Link
                  to={`/projects/${item.slug}`}
                  className="group block h-full rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-line-strong)] hover:shadow-[var(--shadow-card)]"
                >
                  <p className="text-[14px] font-medium leading-snug tracking-tight">
                    {t(item.title)}
                  </p>
                  <p className="mt-1.5 line-clamp-2 text-[12px] leading-relaxed text-[var(--color-ink-faint)]">
                    {t(item.summary)}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  );
}