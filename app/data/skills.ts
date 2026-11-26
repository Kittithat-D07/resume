import type { Localized } from "./profile";

export type SkillGroup = {
  id: string;
  title: Localized;
  summary: Localized;
  items: { name: string; note?: Localized; level: 1 | 2 | 3 }[];
};

/**
 * ระดับทักษะ
 * 3 = ใช้ทำโปรเจกต์จริงได้ / used in real projects
 * 2 = รู้พอใช้งาน / comfortable
 * 1 = เรียนมาแล้ว / learning
 */
export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: { th: "Frontend", en: "Frontend" },
    summary: {
      th: "สร้าง UI ที่ใช้งานได้จริงและ responsive",
      en: "Interfaces that actually work, on every screen size",
    },
    items: [
      { name: "React", level: 3 },
      { name: "Next.js (App Router)", level: 3 },
      { name: "TypeScript", level: 3 },
      { name: "Tailwind CSS", level: 3 },
      { name: "JavaScript (ES2022+)", level: 3 },
      { name: "HTML / CSS", level: 3 },
      { name: "shadcn/ui", level: 2 },
      { name: "Responsive Design", level: 3 },
    ],
  },
  {
    id: "backend",
    title: { th: "Backend & Database", en: "Backend & Database" },
    summary: {
      th: "API, schema และการเก็บข้อมูลที่ไม่พัง",
      en: "APIs, schemas, and storage that does not fall over",
    },
    items: [
      { name: "PostgreSQL", level: 3 },
      { name: "Supabase", level: 3 },
      { name: "Prisma ORM", level: 2 },
      { name: "REST API Design", level: 3 },
      { name: "Next.js Route Handlers", level: 3 },
      { name: "SQL Query Optimization", level: 2 },
      { name: "Auth (NextAuth / RBAC)", level: 2 },
    ],
  },
  {
    id: "devops",
    title: { th: "DevOps & Tooling", en: "DevOps & Tooling" },
    summary: {
      th: "เขียนและส่งมอบงานได้เอง",
      en: "Ship it myself, from commit to production",
    },
    items: [
      { name: "Git & GitHub", level: 3 },
      { name: "Vercel", level: 3 },
      { name: "Docker", level: 2 },
      { name: "CI/CD (GitHub Actions)", level: 2 },
      { name: "Vite", level: 3 },
      { name: "Linux / Shell", level: 2 },
    ],
  },
  {
    id: "tools",
    title: { th: "เครื่องมือช่วยพัฒนา", en: "Developer Tools" },
    summary: {
      th: "ใช้ AI เป็นผู้ช่วย ไม่ใช่คนเขียนโค้ดแทน",
      en: "AI as a pair, not a replacement",
    },
    items: [
      { name: "Cursor / VS Code", level: 3 },
      { name: "GitHub Copilot", level: 3 },
      { name: "Figma (พื้นฐาน)", level: 2 },
      { name: "Postman / Insomnia", level: 2 },
    ],
  },
];

/** เครื่องมือ/เทคโนโลยีที่อยากเรียนเพิ่ม */
export const learningNow = [
  { name: "Unit Testing (Vitest)", note: { th: "กำลังเรียน", en: "Learning" } },
  { name: "Next.js Server Actions", note: { th: "กำลังเรียน", en: "Learning" } },
  { name: "System Design", note: { th: "กำลังเรียน", en: "Learning" } },
  { name: "English Technical Writing", note: { th: "กำลังฝึก", en: "Practicing" } },
];
