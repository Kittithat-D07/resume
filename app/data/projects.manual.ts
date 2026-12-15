import type { Localized } from "./profile";

export type ManualProject = {
  /** ชื่อ repo ใน GitHub — ใช้จับคู่กับข้อมูลที่ดึงอัตโนมัติ */
  repo: string;
  /** slug ของหน้ารายละเอียด */
  slug: string;
  /** แสดงเป็นโปรเจกต์เด่นบนหน้าแรกหรือไม่ */
  featured: boolean;
  /** แสดงบนหน้าแรกเลย หรืออยู่ในส่วน "Other work" */
  showcase: "hero" | "grid" | "hidden";
  title: Localized;
  /** คำโปรยสั้น 1 บรรทัด ใช้ในการ์ด */
  summary: Localized;
  /** ปัญหาที่โปรเจกต์นี้แก้ */
  problem: Localized;
  /** วิธีแก้ */
  approach: Localized;
  /** ผลลัพธ์ / สิ่งที่วัดได้ */
  result: Localized;
  /** สิ่งที่จะปรับปรุงถ้ามีเวลามากกว่านี้ — สัญญาณว่าเข้าใจข้อจำกัดของตัวเอง */
  nextSteps: Localized[];
  /** เด่นของโปรเจกต์ */
  highlights: Localized[];
  /** เทคโนโลยีที่ใช้ */
  stack: string[];
  /** ปีที่เริ่ม */
  year: number;
};

/**
 * ข้อมูลที่เขียนเอง (ภาษาไทย + อังกฤษ) สำหรับแต่ละโปรเจกต์
 * ไฟล์นี้มีสิทธิ์เหนือข้อมูลอัตโนมัติจาก GitHub API เสมอ
 */
export const manualProjects: ManualProject[] = [
  {
    repo: "Kittithat-D07/Order",
    slug: "restaurant-qr-order",
    featured: true,
    showcase: "hero",
    title: {
      th: "Restaurant QR Order System",
      en: "Restaurant QR Order System",
    },
    summary: {
      th: "ระบบสั่งอาหารผ่าน QR ที่ร้าน — เมนูจานร้าน ตะกร้าสินค้า และชำระเงิน",
      en: "Scan-to-order for restaurants — live menu, cart, and QR payment checkout.",
    },
    problem: {
      th: "ร้านอาหารร้านเล็กหลายแห่งยังใช้เมนูกระดาษและจดออเดอร์ด้วยกระดาษ ทำให้ช้า สั่งผิดง่าย และไม่มีข้อมูลยอดขายเลย เจ้าของร้านอยากได้ช่องทางสั่งอาหารที่ลูกค้าใช้เองได้โดยไม่ต้องเปิดแอปเพิ่ม",
      en: "Small restaurants still run on paper menus and handwritten orders — slow, error-prone, and with zero sales data. Owners wanted an ordering channel customers could use without installing another app.",
    },
    approach: {
      th: "สร้างเว็บแอป Next.js (App Router) + TypeScript ที่เปิดจาก QR code บนโต๊ะ ลูกค้าเลือกเมนูจานร้านได้ตามหมวดหมู่ ปรับจำนวนได้ และกดสั่งได้ทันที ฝั่งแอดมินแยกสิทธิ์ร้าน (admin) กับพนักงาน (staff) ที่เห็นเฉพาะออเดอร์ของตัวเอง ข้อมูลเมนูและออเดอร์ทั้งหมดเก็บใน PostgreSQL ผ่าน Supabase พร้อม RLS คุมสิทธิ์ระดับแถว และชำระเงินผ่าน QR PromptPay",
      en: "Built a Next.js (App Router) + TypeScript app opened from a QR code on the table. Customers browse the live menu by category, adjust quantities, and place orders instantly. The admin side splits permissions between owners (admin) and staff (staff) who only see their own orders. Menu and order data live in PostgreSQL through Supabase with row-level security, and checkout goes through QR PromptPay.",
    },
    result: {
      th: "ระบบ deploy อยู่จริงที่ order-sand-delta.vercel.app รองรับ 3 บทบาท (ลูกค้า / พนักงาน / ผู้ดูแล) โดยหน้า /demo ให้ทดลองหน้าจอฝั่งลูกค้าได้ทันทีโดยไม่ต้องเข้าสู่ระบบ มีระบบสต็อกและ audit log บนฐานข้อมูลจริงพร้อม seed ข้อมูลตัวอย่างสำหรับทดสอบ",
      en: "Deployed and live at order-sand-delta.vercel.app, covering three roles (customer / staff / admin). The /demo page lets you try the customer-side UI without signing in, backed by real inventory, an audit log and seeded sample data.",
    },
    nextSteps: [
      {
        th: "เพิ่มระบบส่งข้อความแจ้งเตะเมนูผ่าน LINE Notify เมื่อออเดอร์เข้ามา เพื่อลดเวลารอของร้าน",
        en: "Wire LINE Notify so the kitchen gets pinged the moment an order lands, cutting down waiting time.",
      },
      {
        th: "เขียน unit test ให้ฟังก์ชันคำนวณราคาและสต็อก ซึ่งเป็นจุดที่มีตรรกะทางธุรกิจมากที่สุด",
        en: "Add unit tests around pricing and stock calculations — the highest-value business logic in the app.",
      },
      {
        th: "แยก service layer ออกจาก route handler ให้ทดสอบง่ายขึ้นและรองรับงานจริงที่ซับซ้อนขึ้น",
        en: "Extract a service layer out of the route handlers so the logic is testable and can scale to more complex rules.",
      },
    ],
    highlights: [
      {
        th: "ระบบสิทธิ์ 3 ระดับ (admin / staff / customer) บังคับด้วย Row Level Security ของ Supabase ไม่ได้เชื่อแค่ฝั่ง client",
        en: "Three-tier permissions (admin / staff / customer) enforced with Supabase Row Level Security, not just client-side checks.",
      },
      {
        th: "ระบบจัดการสต็อกแบบ real-time พร้อม audit log ทุกการเปลี่ยนแปลง ใช้ transaction กันข้อมูลตะกร้าเสีย",
        en: "Real-time inventory with an audit trail on every change, using transactions to keep carts consistent.",
      },
      {
        th: "CI/CD อัตโนมัติ: migration ผ่าน Supabase integration และ deploy ขึ้น Vercel พร้อม preview URL ทุก pull request",
        en: "Automated CI/CD: migrations through the Supabase integration and Vercel deploys with a preview URL on every pull request.",
      },
    ],
    stack: ["Next.js 14", "React 18", "TypeScript", "Tailwind CSS 3", "shadcn/ui", "Supabase", "PostgreSQL", "Vercel"],
    year: 2026,
  },
  {
    repo: "Kittithat-D07/mystore",
    slug: "mystore",
    featured: true,
    showcase: "hero",
    title: {
      th: "MyStore — E-commerce Platform",
      en: "MyStore — E-commerce Platform",
    },
    summary: {
      th: "แพลตฟอร์มร้านค้าออนไลน์แบบ full-stack ที่ deploy ได้ด้วย Docker และ Prisma",
      en: "A full-stack storefront with Docker, Prisma, PostgreSQL and password hashing.",
    },
    problem: {
      th: "อยากเรียนรู้การเขียนระบบร้านค้าออนไลน์แบบจริงจัง ตั้งแต่ระบบสมาชิก ตะกร้าสินค้า การชำระเงิน จนถึงการจัดการสินค้าและสต็อก โดยอยากให้โครงสร้างโปรเจกต์พร้อมนำไป deploy ใน production ได้ทันที",
      en: "I wanted to build a genuinely production-shaped online store: accounts, cart, checkout, catalogue and stock, with a structure I could deploy to production without rewriting it.",
    },
    approach: {
      th: "ใช้ Next.js 15 App Router + TypeScript + Prisma ORM เชื่อม PostgreSQL แบ่งโค้ดเป็นโฟลเดอร์ route / lib / components / types ทำ authentication ด้วย bcryptjs + session cookie จัดการสินค้าและออเดอร์ผ่าน API routes พร้อม Docker Compose สำหรับรัน PostgreSQL และระบบ migration ของ Prisma",
      en: "Used Next.js 15 App Router with TypeScript and Prisma against PostgreSQL, splitting code into route / lib / components / types layers. Authentication is bcryptjs plus a session cookie; products and orders are managed through API routes, with Docker Compose for the database and Prisma handling migrations.",
    },
    result: {
      th: "ได้ codebase ที่มี schema ครบ (User, Product, Order, OrderItem) พร้อม seed script และ Docker Compose ที่ clone แล้วรันได้ทันที ทดสอบ auth flow, การเพิ่มสินค้าเข้าตะกร้า และการสร้างออเดอร์ผ่าน Vitest ได้",
      en: "Ended up with a complete schema (User, Product, Order, OrderItem), a seed script, and a Docker Compose setup that runs after a clone. The auth flow, cart additions, and order creation are all covered by Vitest tests.",
    },
    nextSteps: [
      {
        th: "เพิ่มระบบ payment gateway และ webhook สำหรับยืนยันยอดเงินจริง",
        en: "Add a payment gateway with a webhook so payments are confirmed for real.",
      },
      {
        th: "ทำ image upload แบบ object storage พร้อม resize ตอนอัปโหลด แทนการเก็บไฟล์ใน public/",
        en: "Move images to object storage with resizing on upload instead of keeping them in public/.",
      },
      {
        th: "เพิ่ม rate limiting และ refresh token rotation ให้ session ปลอดภัยขึ้นอีก",
        en: "Add rate limiting and refresh-token rotation to harden the session handling.",
      },
    ],
    highlights: [
      {
        th: "แยกชั้นโค้ดชัดเจน (route / lib / components / types) ทำให้ย้ายไปโปรเจกต์อื่นได้ง่าย",
        en: "A clear route / lib / components / types split, so the project is portable to other work.",
      },
      {
        th: "Docker Compose + Prisma migration ทำให้ทีมใหม่รัน project ได้ใน 3 คำสั่ง",
        en: "Docker Compose plus Prisma migrations gets a new teammate running in three commands.",
      },
      {
        th: "ใช้ Zod ตรวจ input ทุกชั้น และ bcryptjs เก็บรหัสผ่านแบบ hash ไม่เก็บข้อความซ้ำ",
        en: "Zod validates input at every layer, and bcryptjs hashes passwords instead of storing them.",
      },
    ],
    stack: ["Next.js 15", "TypeScript", "Prisma", "PostgreSQL", "Docker", "Tailwind CSS", "Zod", "bcryptjs", "Vitest"],
    year: 2026,
  },
  {
    repo: "Kittithat-D07/secure-auth",
    slug: "secure-auth",
    featured: false,
    showcase: "grid",
    title: {
      th: "Secure Auth — Authentication System",
      en: "Secure Auth — Authentication System",
    },
    summary: {
      th: "ระบบยืนยันตัวตนที่เน้นความปลอดภัย เช่น การ hash รหัสผ่านและการจัดการ session",
      en: "An authentication system focused on password hashing and session handling.",
    },
    problem: {
      th: "อยากเข้าใจกลไกการยืนยันตัวตนที่ปลอดภัยในระดับลึก ตั้งแต่การเก็บรหัสผ่านไปจนถึงการจัดการ token และ session",
      en: "I wanted a deep, hands-on understanding of how secure authentication actually works — from password storage to token and session handling.",
    },
    approach: {
      th: "สร้าง flow ล็อกอิน/สมัครสมาชิกแบบเต็มรูปแบบ มีการ hash รหัสผ่านแบบ salted, ตรวจความแข็งแรงของรหัสผ่าน, จัดการ session ด้วย token ที่มีอายุ และเพิ่ม rate limiting ป้องกัน brute force",
      en: "Implemented a complete signup/login flow with salted password hashing, password strength checks, expiring session tokens, and rate limiting against brute-force attempts.",
    },
    result: {
      th: "ได้ชุดโค้ดที่นำไปใช้ซ้ำได้จริงในโปรเจกต์อื่น และเป็นพื้นฐานที่ผมใช้ต่อในระบบ Order และ MyStore รวมถึงเข้าใจว่าทำไมถึงต้องมี bcrypt และ salt ทุกครั้ง",
      en: "Produced a reusable auth module that fed directly into the Order and MyStore projects, and a much clearer sense of why bcrypt and salting are non-negotiable.",
    },
    nextSteps: [
      {
        th: "เพิ่ม 2FA ด้วย TOTP และการเข้ารหัสแบบ end-to-end",
        en: "Add TOTP-based 2FA and end-to-end encryption.",
      },
    ],
    highlights: [
      {
        th: "ใช้ salted hashing + constant-time comparison กัน timing attack",
        en: "Salted hashing with constant-time comparison to blunt timing attacks.",
      },
    ],
    stack: ["JavaScript", "Node.js", "Express"],
    year: 2026,
  },
  {
    repo: "Kittithat-D07/ecu-hud",
    slug: "ecu-hud",
    featured: false,
    showcase: "grid",
    title: {
      th: "ECU HUD — Automotive Data Display",
      en: "ECU HUD — Automotive Data Display",
    },
    summary: {
      th: "หน้าจอแสดงผลข้อมูลรถยนต์แบบ Head-Up Display ที่อ่านค่าเร็วได้",
      en: "A head-up display for vehicle telemetry you can read at a glance.",
    },
    problem: {
      th: "สนใจการแสดงข้อมูลที่เปลี่ยนแปลงเร็วแบบ real-time ให้อ่านได้ทันทีโดยไม่ต้องละสายตา ซึ่งเป็นโจทย์ที่ต่างจากเว็บทั่วไปมาก",
      en: "I was curious about rendering fast-changing data so it can be read instantly without looking away — a very different problem from ordinary web UI.",
    },
    approach: {
      th: "สร้างหน้าจอแบบ canvas-based วาดกราฟและค่าตัวเลขซ้อนกันบนพื้นหลังโปร่งแสง ปรับสีและขนาดตัวอักษรตามเกณฑ์ เพื่อให้อ่านได้แม้ในสภาพแสงจ้า",
      en: "Built a canvas-based screen that overlays charts and numeric readouts on a translucent background, scaling colour and type size to thresholds so values stay readable in daylight.",
    },
    result: {
      th: "ได้เว็บที่เปิดใช้งานได้ตรงจาก GitHub Pages และได้ประสบการณ์จริงกับการวาดกราฟแบบ 60fps และการจัดการหน่วยความจำของ canvas",
      en: "Shipped a version that runs straight from GitHub Pages, and got real experience with 60fps canvas drawing and canvas memory management.",
    },
    nextSteps: [
      {
        th: "เชื่อมกับสัญญาณ OBD-II จริงผ่าน Web Serial API",
        en: "Connect to real OBD-II data over the Web Serial API.",
      },
    ],
    highlights: [
      {
        th: "Canvas rendering แบบไม่พึ่งเฟรมเวิร์ก เหมาะกับข้อมูลที่อัปเดตต่อเนื่อง",
        en: "Framework-free canvas rendering, well suited to continuously updating data.",
      },
    ],
    stack: ["HTML", "CSS", "JavaScript", "Canvas"],
    year: 2026,
  },
  {
    repo: "Kittithat-D07/Fly",
    slug: "fly",
    featured: false,
    // ซ่อนไว้ก่อน: repo Kittithat-D07/Fly เป็น handler รับข้อมูลจาก ESP32 แล้วส่งเข้า Telegram
    // ไม่มีไฟล์ HTML/CSS เลย และไม่มี deployment ที่รันอยู่ — ข้อความการ์ดนี้จึงไม่ตรงกับ repo จริง
    showcase: "hidden",
    title: {
      th: "Fly — Travel Landing Page",
      en: "Fly — Travel Landing Page",
    },
    summary: {
      th: "หน้า landing page สำหรับการท่องเที่ยวที่ออกแบบเน้น typography และความเร็ว",
      en: "A travel landing page built around typography and speed.",
    },
    problem: {
      th: "ฝึกการออกแบบหน้า landing page ที่สื่อความรู้สึกของประเทศยากโดยไม่พึ่ง dependency หนัก ๆ",
      en: "Practising how to make a landing page convey the feel of a destination without leaning on heavy dependencies.",
    },
    approach: {
      th: "ใช้ semantic HTML ล้วน ตัดสินใจเรื่อง hierarchy ของฟอนต์และช่องไฟอย่างเคร่งครัด และทำให้ครับ light ที่สุดเท่าที่ทำได้",
      en: "Pure semantic HTML, strict typographic and spacing hierarchy, and the lightest possible payload.",
    },
    result: {
      th: "ได้ live demo ที่ deploy แล้ว และเป็นบทเรียนเรื่องการตัดสิ่งที่ไม่จำเป็นออกจากดีไซน์",
      en: "A live deployed demo, and a lesson in removing what a design does not need.",
    },
    nextSteps: [
      {
        th: "เพิ่มระบบค้นหาเที่ยวบินและแสดงราคาจาก API จริง",
        en: "Add flight search and live pricing from a real API.",
      },
    ],
    highlights: [
      {
        th: "เว็บที่โหลดเร็วและยังดูดี — ไม่มี framework หนักอยู่เบื้องหลัง",
        en: "Fast to load and still looks good, with no heavy framework behind it.",
      },
    ],
    stack: ["JavaScript", "HTML", "CSS"],
    year: 2025,
  },
  {
    repo: "Kittithat-D07/resume",
    slug: "ai-agent-team",
    featured: false,
    showcase: "grid",
    title: {
      th: "การบริหารทีม AI Agent เพื่อพัฒนาและตรวจสอบเว็บ Portfolio",
      en: "Running a team of AI agents to build and review this portfolio",
    },
    summary: {
      th: "เว็บเรซูเม่นี้พัฒนาร่วมกันโดย AI 5 Agent คนละโมเดลและคนละบทบาท ผ่าน GitHub Issue → Branch → Pull Request",
      en: "This résumé site is built by five AI agents on different models, each with one role, through GitHub issues → branches → pull requests.",
    },
    problem: {
      th: "การให้ AI ตัวเดียวทำทุกอย่างทั้งออกแบบ เขียนโค้ด และตรวจงานเอง ทำให้คุณภาพต่ำและตรวจไม่เจอบั๊กของตัวเอง",
      en: "One AI doing everything — design, code and self-review — gives weak quality: it cannot catch its own bugs.",
    },
    approach: {
      th: "ใช้ 5 Agent แยกบทบาทและแยกโมเดล: ตัวหลักวางแผนและตรวจรับ, LUNA ตรวจ UX, NOVA วิเคราะห์โครงสร้าง, SOL แก้โค้ด และ PIXEL ตรวจ QA อิสระ โดยไม่มีใครตรวจงานตัวเอง ทุกงานผ่าน Issue → branch → PR ก่อน merge และเจ้าของโปรเจกต์เป็นคนตัดสินใจว่า merge หรือไม่",
      en: "Five agents, split by role and by model: the main session plans and reviews, LUNA covers UX, NOVA analyses structure, SOL edits code, and PIXEL does independent QA — nobody reviews their own work. Every change goes issue → branch → pull request before merge, and the project owner decides what merges.",
    },
    result: {
      th: "ทุกการเปลี่ยนแปลงผ่าน PR และถูกตรวจก่อน merge — เช่น PIXEL จับเทสปลอมที่ grep ข้อความในไฟล์แทนที่จะรันจริงได้ก่อน merge",
      en: "Every change goes through a pull request and is reviewed before merge — PIXEL once rejected a fake test that grepped the source instead of exercising behaviour.",
    },
    nextSteps: [
      {
        th: "เพิ่มหน้า dashboard สถานะงานของแต่ละ Agent",
        en: "Add a dashboard showing each agent's task status",
      },
      {
        th: "วัดต้นทุนต่อรอบให้แม่นขึ้นจาก usage ของ API",
        en: "Track cost per round more precisely from API usage",
      },
    ],
    highlights: [
      {
        th: "แยกคนเขียนโค้ดกับคนตรวจ QA คนละ Agent",
        en: "Code author and QA reviewer are different agents",
      },
      {
        th: "ทุก commit ผ่าน typecheck, node:test และ prerender build",
        en: "Every commit passes typecheck, node:test and a prerender build",
      },
      {
        th: "มีเทสกันข้อมูลเท็จและไฟล์ส่วนตัวหลุดเข้า public/",
        en: "Tests guard against wrong facts and private files leaking into public/",
      },
    ],
    stack: ["React Router 8", "TypeScript", "Vite 8", "Tailwind CSS 4", "GitHub CLI", "Hermes Agent"],
    year: 2026,
  },
];

/** ตัวช่วยหาโปรเจกต์จาก slug */
export function findManualProject(slug: string): ManualProject | undefined {
  return manualProjects.find((p) => p.slug === slug);
}
