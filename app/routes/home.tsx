import type { MetaFunction } from "react-router";
import { Hero } from "~/components/sections/Hero";
import { ProjectsSection } from "~/components/sections/ProjectsSection";
import { SkillsSection } from "~/components/sections/SkillsSection";
import { AboutSection } from "~/components/sections/AboutSection";
import { ExperienceSection } from "~/components/sections/ExperienceSection";
import { ContactSection } from "~/components/sections/ContactSection";
import { profile } from "~/data/profile";
import { liveProjectCount, projects } from "~/data/projects";
import { withBase } from "~/utils/base";
import { SITE_URL } from "~/data/site";

export const links = () => [{ rel: "canonical", href: `${SITE_URL}/` }];

export const meta: MetaFunction = () => {
  const title = `${profile.name.en} — ${profile.role.en}`;
  const description = `Portfolio of ${profile.name.en}, a ${profile.role.en.toLowerCase()} building full-stack web apps with React, TypeScript and PostgreSQL. ${liveProjectCount} live project${liveProjectCount === 1 ? "" : "s"}, source code included.`;

  return [
    { title },
    { name: "description", content: description },
    { name: "author", content: profile.name.en },

    { property: "og:type", content: "website" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: `${SITE_URL}${withBase("/og-image.png")}` },
    { property: "og:url", content: `${SITE_URL}/` },
    { property: "og:locale", content: "th_TH" },
    { property: "og:locale:alternate", content: "en_US" },

    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: `${SITE_URL}${withBase("/og-image.png")}` },

    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@type": "Person",
        name: profile.name.en,
        alternateName: profile.name.th,
        jobTitle: profile.role.en,
        email: `mailto:${profile.email}`,
        url: SITE_URL,
        sameAs: [profile.githubPrimary, profile.githubSecondary, profile.linkedin],
        knowsAbout: [
          "TypeScript",
          "React",
          "Next.js",
          "PostgreSQL",
          "Supabase",
          "Prisma",
          "Docker",
        ],
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Rajamangala University of Technology Phra Nakhon (RMUTP)",
        },
      },
    },
  ];
};

export default function Home() {
  return (
    <>
      <Hero />
      <ProjectsSection />
      <SkillsSection />
      <AboutSection />
      <ExperienceSection />
      <ContactSection />

      <nav className="sr-only" aria-label="Project case studies">
        <h2>Case studies</h2>
        <ul>
          {projects
            .filter((project) => project.showcase !== "hidden")
            .map((project) => (
            <li key={project.slug}>
              <a href={`/projects/${project.slug}`}>{project.title.en}</a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}