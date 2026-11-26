/**
 * แก้ไฟล์นี้เพื่ออัปเดตข้อมูลส่วนตัวของคุณ
 * ---------------------------------------------------------------------------
 * This is the only file you need to edit to update the personal information
 * shown across the site. Every string supports two locales: `th` and `en`.
 */

import { withBase } from "~/utils/base";

export type Localized = {
  th: string;
  en: string;
};

export const profile = {
  /** ชื่อ-นามสกุลเต็ม — ใส่ชื่อจริงของคุณ */
  name: {
    th: "กิตติธัช ขุนคลังแสง",
    en: "Kittithat Khunklangsaeng",
  } satisfies Localized,

  /** ตำแหน่งงานที่เล็ง / Target role */
  role: {
    th: "วิศวกรซอฟต์แวร์ (เพิ่งเริ่มต้น)",
    en: "Software Engineer (Entry Level)",
  } satisfies Localized,

  /** ประโยคแนะนำตัวสั้น ๆ ใน hero */
  tagline: {
    th: "สร้างเว็บแอปที่คนใช้ง่ายจริง — ลงมือทำเองทั้งหมดตั้งแต่ฐานข้อมูลถึง UI",
    en: "I build web apps people can actually use — from database to UI, end to end.",
  } satisfies Localized,

  /** ข้อความยาว 2-3 บรรทัดในส่วน About */
  intro: {
    th: "จบวิศวกรรมคอมพิวเตอร์จากมหาวิทยาลัยเทคโนโลยีราชมงคลพระนคร (RMUTP) เกรด 3.52 สนใจพัฒนาเว็บแอปแบบ full-stack ชอบแก้ปัญหาเรื่องข้อมูลและ UX ที่ติดตัวผู้ใช้จริง ตั้งเป้าที่จะเติบโตในทีมที่ทำงานจริงและเรียนรู้จากคนรอบข้าง",
    en: "Computer Engineering graduate from RMUTP with a 3.52 GPA. I enjoy building full-stack web applications, digging into data problems, and polishing the UX that end users actually touch. My goal is to grow inside a real product team and learn from the people around me.",
  } satisfies Localized,

  /**
   * รูปโปรไฟล์ (เก็บใน public/ จึง deploy ได้ตรง ๆ)
   * ไฟล์: public/portrait.jpg
   */
  avatar: {
    th: "/portrait.jpg",
    en: "/portrait.jpg",
  } satisfies Localized,

  location: {
    th: "กรุงเทพมหานคร ประเทศไทย",
    en: "Bangkok, Thailand",
  } satisfies Localized,

  /** สถานะการรับงาน — แสดงเป็นจุดเขียวใน hero */
  availability: {
    th: "พร้อมรับงาน / สมัครงานที่เปิดรับสมัคร",
    en: "Available for work / open to new roles",
  } satisfies Localized,

  /** ชนิดงานที่สนใจรับ */
  interestedIn: {
    th: ["Software Engineer (Frontend)", "Full-stack Developer", "Backend / API Developer"],
    en: ["Software Engineer (Frontend)", "Full-stack Developer", "Backend / API Developer"],
  } satisfies { th: string[]; en: string[] },

  email: "kittithat.kks@gmail.com",
  phone: "0657379283",
  lineId: "",
  location_url: "https://www.google.com/maps/place/Bangkok",
  linkedin: "https://www.linkedin.com/in/kittithat-d07",
  githubPrimary: "https://github.com/Kittithat-D07",
  githubSecondary: "https://github.com/Kittithat7",
  /**
   * ลิงก์ไฟล์เรซูเม่ (PDF)
   * ปกติคือ "/resume.pdf" — ไฟล์อยู่ใน public/ จึง deploy ได้ตรง ๆ
   */
  resumeUrl: withBase("/resume.pdf"),
} as const;

/** การศึกษา */
export const education = [
  {
    school: {
      th: "มหาวิทยาลัยเทคโนโลยีราชมงคลพระนคร (RMUTP)",
      en: "Royal Military Institute of Technology, Phra Nakhon (RMUTP)",
    } satisfies Localized,
    degree: {
      th: "วิศวกรรมคอมพิวเตอร์",
      en: "B.Eng. Computer Engineering",
    } satisfies Localized,
    period: {
      th: "พ.ศ. 2567 – 2570",
      en: "2024 – 2027",
    } satisfies Localized,
    location: {
      th: "กรุงเทพมหานคร ประเทศไทย",
      en: "Bangkok, Thailand",
    } satisfies Localized,
    gpa: {
      th: "เกรด 3.52",
      en: "GPA 3.52",
    } satisfies Localized,
    detail: {
      th: "วิชาหลัก: ระบบฐานข้อมูล, สถาปัตยกรรมซอฟต์แวร์, เครือข่าย, ปัญญาประดิษฐ์, วิทยาการคอมพิวเตอร์",
      en: "Core coursework: databases, software architecture, computer networks, AI, general computer science",
    } satisfies Localized,
  },
];

/** ประสบการณ์ (ฝึกงาน / อินเทิร์นชิพ / โปรเจกต์มหาวิทยาลัย) */
export const experience = [
  {
    role: {
      th: "นักศึกษาฝึกงาน / ผู้พัฒนาอิสระ",
      en: "Trainee / Independent Developer",
    } satisfies Localized,
    org: {
      th: "โปรเจกต์ส่วนตัว",
      en: "Self-directed projects",
    } satisfies Localized,
    period: {
      th: "พ.ศ. 2568 – ปัจจุบัน",
      en: "2025 – Present",
    } satisfies Localized,
    points: [
      {
        th: "พัฒนา Restaurant QR Order System แบบ full-stack ด้วย Next.js + TypeScript + Supabase (PostgreSQL) รองรับเมนูจานร้าน ตะกร้าสินค้า และระบบชำระเงิน QR โดยใช้ Tailwind CSS 3 กับ shadcn/ui",
        en: "Built a full-stack Restaurant QR Order System with Next.js, TypeScript and Supabase (PostgreSQL): shop menus, cart, and QR payment checkout, styled with Tailwind CSS 3 and shadcn/ui.",
      },
      {
        th: "เขียน schema ฐานข้อมูลและ API จริง รวมถึงระบบจัดการผู้ใช้/สิทธิ์ (role-based access) และ seed ข้อมูลตัวอย่างสำหรับทดสอบ",
        en: "Designed the database schema and REST APIs, including role-based access control and seed data for testing.",
      },
      {
        th: "ทำ CI/CD ด้วย Supabase integration สำหรับ migration และ deploy อัตโนมัติขึ้น Vercel พร้อม preview deployment ทุก pull request",
        en: "Set up CI/CD with Supabase integration for migrations and automatic Vercel deploys with per-PR previews.",
      },
    ],
  },
];

/** จุดแข็ง / สิ่งที่ชอบทำ */
export const strengths = [
  {
    title: { th: "แก้ปัญหาเชิงข้อมูล", en: "Data-side problem solving" } satisfies Localized,
    body: {
      th: "ชอบไล่หาสาเหตุที่ข้อมูลไม่ตรงกับที่คาดไว้ ตั้งแต่ query ช้าไปจนถึง edge case ที่ทำให้ฟีเจอร์พัง",
      en: "I enjoy tracking down why the data doesn't match expectations — from slow queries to the edge cases that break a feature.",
    } satisfies Localized,
  },
  {
    title: { th: "ทำให้ UI ใช้ง่าย", en: "Making the UI obvious" } satisfies Localized,
    body: {
      th: "เชื่อว่าฟีเจอร์ที่ดีคือฟีเจอร์ที่ผู้ใช้ไม่ต้องอ่านคู่มือ เลยใส่เตรียม/ข้อความอธิบายในทุกจุดที่สงสัย",
      en: "A good feature is one the user never has to read a manual for, so I add hints and empty states everywhere I'm unsure.",
    } satisfies Localized,
  },
  {
    title: { th: "เขียนโค้ดให้คนอื่นอ่านต่อได้", en: "Code that reads well later" } satisfies Localized,
    body: {
      th: "ตั้งชื่อให้ชัด แยกฟังก์ชันให้เล็ก และเขียน README ทุกโปรเจกต์ เพราะเชื่อว่าการสื่อสารกับโค้ดสำคัญกว่าความฉลาด",
      en: "Clear naming, small functions, and a README for every project — communication with code matters more than cleverness.",
    } satisfies Localized,
  },
];

/** ลิงก์ทางสังคม / ช่องทางติดต่อที่แสดงในหน้า Contact */
export const contactLinks = [
  {
    id: "github",
    label: "GitHub",
    href: profile.githubPrimary,
    handle: "@Kittithat-D07",
    icon: "github",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: profile.linkedin,
    handle: "kittithat-d07",
    icon: "linkedin",
  },
  {
    id: "email",
    label: "Email",
    href: `mailto:${profile.email}`,
    handle: profile.email,
    icon: "mail",
  },
  ...(profile.phone
    ? [
        {
          id: "phone" as const,
          label: "Phone",
          href: `tel:${profile.phone.replace(/\s/g, "")}`,
          handle: profile.phone,
          icon: "phone" as const,
        },
      ]
    : []),
] as const;

/** ข้อมูล GitHub ที่ดึงอัตโนมัติจาก API (สร้างโดย scripts/sync-github.mjs) */
export const GITHUB_USERS = ["Kittithat-D07", "Kittithat7"] as const;
