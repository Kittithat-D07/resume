# Portfolio — Kittithat Khunklangsaeng

เว็บ Portfolio แบบ Bento Grid สำหรับสมัครงาน First Job
A bilingual (ไทย / English) static portfolio built for a Computer Engineering graduate's first job hunt.

> **สรุปสั้น ๆ / TL;DR**
> เว็บ static ล้วน ๆ deploy ฟรี 100% · SEO ดี (มี HTML จริงให้ bot อ่าน) · เร็ว ·
> ดึงข้อมูลโปรเจกต์จาก GitHub อัตโนมัติ · มีลูกเล่นแต่ไม่รก

---

## 1. เทคโนโลยี / Tech stack

| Layer | Tool | Why |
|---|---|---|
| Build | [Vite 8](https://vite.dev) | เร็ว, config น้อย |
| UI | [React 19](https://react.dev) | + [TypeScript](https://www.typescriptlang.org) |
| Routing | [React Router 8](https://reactrouter.com) — framework mode | prerender เป็น static HTML |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) | `@theme` ใน CSS ไม่ต้องมี `tailwind.config.js` |
| Hosting | Cloudflare Pages (หลัก) / Vercel / GitHub Pages | ฟรีทั้งหมด |

ตัวเลือกภาษา (Theme toggle) และภาษา (ไทย / EN) จำค่าไว้ใน `localStorage`

---

## 2. เริ่มใช้งาน / Getting started

```bash
npm install
npm run dev          # http://localhost:5173
```

### คำสั่งทั้งหมด / All scripts

| Script | ทำอะไร |
|---|---|
| `npm run dev` | เปิด dev server พร้อม HMR |
| `npm run build` | build + prerender static HTML ลง `build/client` |
| `npm run preview` | เปิด build ล่าสุดแบบ local |
| `npm run typecheck` | สร้าง type ของ route + ตรวจ TypeScript |
| `npm run sync:github` | ดึงข้อมูล repo จาก GitHub API → `app/data/github.json` |
| `npm run sitemap` | สร้าง `public/sitemap.xml` ใหม่ |
| `npm run check:links` | ตรวจลิงก์ภายใน/ไฟล์ static/ลิงก์ภายนอกก่อน deploy |
| `npm test` | ตรวจข้อมูลการศึกษาที่แก้แล้ว + กันไฟล์ส่วนตัวหลุดเข้า `public/` |
| `npm run verify` | `test` + `typecheck` (รันก่อนเปิด PR) |
| `npm run resume` | สร้าง `public/resume.pdf` ใหม่จาก `scripts/resume.html` |
| `npm run og:image` | สร้าง `public/og-image.png` ใหม่ (1200×630) |

> `npm run build` จะรัน `sync:github` + `sitemap` ให้อัตโนมัติ (ผ่าน `prebuild` hook) อยู่แล้ว

---

## 3. แก้ข้อมูลส่วนตัว / Editing your data

**ไฟล์เดียวที่ต้องแก้บ่อยที่สุด: `app/data/profile.ts`**
ชื่อ, ตำแหน่งงาน, คำโปรย, การศึกษา, ประสบการณ์, จุดแข็ง, ลิงก์ติดต่อ

ทุกข้อความรองรับ 2 ภาษา:

```ts
tagline: {
  th: "สร้างเว็บแอปที่คนใช้ง่ายจริง",
  en: "I build web apps people can actually use",
} satisfies Localized,
```

### ตารางไฟล์ข้อมูล / Data map

| ไฟล์ | เนื้อหา | แก้เมื่อ |
|---|---|---|
| `app/data/profile.ts` | ข้อมูลส่วนตัว, การศึกษา, ประสบการณ์, ลิงก์ติดต่อ | ชื่อ / ตำแหน่ง / อีเมล / จังหวัด |
| `app/data/projects.manual.ts` | case study ของแต่ละโปรเจกต์ (ไทย + อังกฤษ) | อยากเล่าเรื่องโปรเจกต์ให้ชัดขึ้น |
| `app/data/skills.ts` | ทักษะจัดกลุ่มพร้อมระดับ (1–3) | เพิ่ม/ลดทักษะ |
| `app/data/github.json` | ข้อมูลที่ดึงอัตโนมัติจาก GitHub | **อย่าแก้เอง** — รัน `npm run sync:github` แทน |
| `scripts/resume.html` | ต้นฉบับของเรซูเม่ PDF | แก้แล้วรัน `npm run resume` |
| `scripts/og-image.html` | ต้นฉบับของ OG image | แก้แล้วรัน `npm run og:image` |

### เพิ่มโปรเจกต์ใหม่

1. เพิ่ม object ใหม่ใน `manualProjects` (`app/data/projects.manual.ts`)
   ```ts
   {
     repo: "Kittithat-D07/my-new-repo",  // ต้องตรงกับชื่อ repo จริง
     slug: "my-new-repo",               // ใช้เป็น URL: /projects/my-new-repo
     featured: true,                    // true = การ์ดใหญ่หน้าแรก
     showcase: "hero",                   // "hero" | "grid" | "hidden"
     title: { th: "...", en: "..." },
     summary: { th: "...", en: "..." },
     problem: { th: "...", en: "..." },
     approach: { th: "...", en: "..." },
     result: { th: "...", en: "..." },
     nextSteps: [{ th: "...", en: "..." }],
     highlights: [{ th: "...", en: "..." }],
     stack: ["Next.js", "TypeScript", "PostgreSQL"],
     year: 2026,
   }
   ```
2. รัน `npm run build` — route ใหม่จะถูก prerender ให้อัตโนมัติ
   (รายการ `prerender` ใน `react-router.config.ts` ดึงจาก `manualProjects` อยู่แล้ว)

> **สำคัญ:** ไฟล์ manual มีสิทธิ์เหนือข้อมูลอัตโนมัติเสมอ ถ้าอยากให้ข้อมูลจาก GitHub
> (จำนวน commit, ภาษาที่ใช้, วันที่ push) อัปเดตต้องรัน `npm run sync:github` ก่อน

---

## 4. ระบบดึงข้อมูล GitHub อัตโนมัติ / Automated GitHub sync

`scripts/sync-github.mjs` ดึงข้อมูลจากทั้ง 2 account (`Kittithat-D07`, `Kittithat7`):

- รายการ repo, คำอธิบาย, ภาษาที่ใช้, จำนวน commit, `homepage` (live demo), topics, stars
- เขียนลง `app/data/github.json` (commit ไว้ใน git เพื่อให้ build ได้แม้ offline)
- **Offline fallback**: ถ้า GitHub API ล้มเหลวหรือโดน rate limit → ใช้ไฟล์ `github.json` ล่าสุดที่ commit ไว้
- รันอัตโนมัติก่อน `npm run build`

ถ้าอยากได้ข้อมูลสดทุกครั้ง ให้ใส่ Personal Access Token (read-only ก็พอ):

```bash
# Windows PowerShell
$env:GITHUB_TOKEN = "ghp_xxx"
npm run sync:github
```

---

## 5. ลูกเล่น / Easter eggs

ทุกอันปิดอัตโนมัติเมื่อเปิด `prefers-reduced-motion: reduce`

| ลูกเล่น | วิธีใช้ |
|---|---|
| **Command Palette** | กด `Ctrl+K` (Mac: `Cmd+K`) — ค้นหา section / โปรเจกต์ / คัดลอกอีเมล |
| **Terminal** | กด `` Ctrl+` `` — พิมพ์ `help`, `neofetch`, `cat resume.txt`, `skills`, `contact`, `sudo hire me` |
| **Konami Code** | พิมพ์ `↑ ↑ ↓ ↓ ← → ← → B A` — confetti เบา ๆ |
| **Scroll Progress** | แถบบนจอ + ตัวเลข % |
| **Copy email** | คลิกอีเมล → toast "คัดลอกแล้ว" |
| **Achievements** | มุมล่างซ้าย นับสิ่งที่คุณเจอ (จำไว้ใน localStorage) |
| **Theme toggle** | ปุ่มพระจันทร์ใน nav (light / dark) |

---

## 6. Deploy

### 6.1 Cloudflare Pages (ตัวเลือกหลัก — ฟรี 100%)

> Static + bandwidth ไม่จำกัด, 500 builds/เดือน, HTTPS ฟรี, custom domain ฟรี 100 โดเมน, อนุญาตเชิงพาณิชย์

**วิธีที่ 1 — เชื่อมกับ Git (แนะนำ)**

1. push โปรเจกต์ขึ้น GitHub (branch `main`)
2. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
3. เลือก repo นี้ → ตั้งค่า:
   | ช่อง | ค่า |
   |---|---|
   | Framework preset | `None` |
   | Build command | `npm run build` |
   | Build output directory | `build/client` |
   | Node version | `22` (Environment variable `NODE_VERSION=22`) |
4. **Save and Deploy** → ได้ URL เช่น `https://your-repo.pages.dev`

`public/_headers` (cache + security headers) และ `public/_redirects` (SPA fallback) จะถูกอ่านอัตโนมัติเฉพาะกับ Cloudflare Pages / Netlify
ถ้า deploy บน Vercel ค่า cache header ให้ดูที่ `vercel.json` แทน (Vercel ไม่อ่านไฟล์ `_headers`)

**วิธีที่ 2 — Deploy จาก GitHub Actions (สร้างไว้ให้แล้ว)**

`.github/workflows/deploy-cloudflare.yml` — เพิ่ม 3 secrets ใน **Settings → Secrets and variables → Actions**:

| Secret | หาได้จาก |
|---|---|
| `CLOUDFLARE_API_TOKEN` | Cloudflare → My Profile → API Tokens → **Edit Cloudflare Workers template** |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare → Workers & Pages → ดู Account ID ของ account คุณ |
| `CLOUDFLARE_PROJECT_NAME` | ชื่อ Pages project |

### 6.2 Vercel (ทางเลือก)

```bash
npm i -g vercel
vercel            # deploy
vercel --prod     # production
```

ตั้งค่าใน dashboard: Framework Preset = **Vite** · Build Command = `npm run build` ·
Output Directory = `build/client`

> แผน Hobby ฟรี แต่จำกัดการใช้งานเชิงพาณิชย์ — ถ้าจะใช้เว็บนี้หาเงินควรอัปเกรดเป็น Pro

### 6.3 GitHub Pages (ทางเลือกสำรอง)

GitHub Pages เสิร์ฟไฟล์จาก `/<ชื่อ-repo>/` จึงต้องตั้ง base path

1. **Settings → Pages → Source = GitHub Actions**
2. ในไฟล์ `.github/workflows/deploy-gh-pages.yml` ตั้งค่า variable:
   **Settings → Secrets and variables → Actions → Variables** → `BASE_PATH` = `/ชื่อ-repo/`
   (ต้องมี `/` นำหน้าและ `/` ท้าย)
3. push ขึ้น `main` — workflow จะ build ด้วย `BASE_PATH` แล้ว deploy ให้

โค้ดรองรับ base path อยู่แล้วผ่าน `BASE_PATH` env → `vite.config.ts` (`base`) +
`react-router.config.ts` (`basename`) + `app/utils/base.ts` (`withBase()` สำหรับไฟล์ static)

### 6.4 โดเมนของตัวเอง

- **Cloudflare**: Pages → Custom domains → เพิ่มโดเมน (ชี้ CNAME ตามที่เว็บบอก)
- **Vercel**: Project → Settings → Domains
- **GitHub Pages**: Settings → Pages → Custom domain

แก้ `og:url` และ JSON-LD `url` ใน `app/routes/home.tsx` ให้ตรงกับโดเมนจริงด้วย

---

## 7. โครงสร้างโปรเจกต์ / Project structure

```
.
├─ app/
│  ├─ root.tsx                  # layout, meta, OG tags, skip-link
│  ├─ routes.ts                 # นิยามเส้นทาง
│  ├─ routes/
│  │  ├─ home.tsx               # หน้าแรก Bento
│  │  ├─ project-detail.tsx     # /projects/:slug (prerender)
│  │  └─ not-found.tsx
│  ├─ components/
│  │  ├─ layout/                # Nav, Footer, ScrollProgress
│  │  ├─ bento/                 # BentoCard
│  │  ├─ sections/              # Hero, Projects, Skills, About, Experience, Contact
│  │  ├─ ui/                    # Icon, Reveal, Toast
│  │  └─ playful/               # CommandPalette, TerminalEasterEgg
│  ├─ context/                  # theme.tsx, locale.tsx
│  ├─ data/                     # profile, skills, projects.manual, projects, site, github.json
│  ├─ utils/base.ts             # withBase() สำหรับ GitHub Pages
│  └─ styles/app.css            # Tailwind v4 @theme tokens
├─ scripts/
│  ├─ sync-github.mjs           # ดึงข้อมูล GitHub
│  ├─ generate-sitemap.mjs
│  ├─ generate-og-image.mjs
│  ├─ generate-resume.mjs
│  ├─ check-links.mjs
│  ├─ og-image.html
│  └─ resume.html
├─ public/                      # favicon, og-image.png, resume.pdf, robots.txt, sitemap.xml, _headers, _redirects
├─ .github/workflows/           # deploy-cloudflare.yml, deploy-gh-pages.yml
├─ react-router.config.ts       # ssr:false + prerender + basename
└─ vite.config.ts               # tailwindcss() + reactRouter() + base
```

---

## 8. SEO / Accessibility

- `<title>` + `<meta description>` + OpenGraph + Twitter Card แยกต่อหน้า
- JSON-LD `schema.org/Person` (พร้อม `alumniOf` และ `sameAs`)
- `public/og-image.png` (1200×630) · `public/sitemap.xml` · `public/robots.txt`
- **Prerender**: ทุกหน้าถูก render เป็น HTML จริงตอน build → bot อ่านข้อความได้โดยไม่ต้องรัน JavaScript
- Semantic HTML, `h1` เดียวต่อหน้า, skip-link, focus ring มองเห็น, alt text ครบ
- รองรับคีย์บอร์ดทั้งเว็บ (Command Palette / Terminal ใช้ keyboard ได้)

---

## 9. Checklist ก่อนส่งใบสมัคร / Before you apply

- [ ] อัปเดตชื่อ อีเมล จังหวัด ใน `app/data/profile.ts`
- [ ] ใส่ประสบการณ์ฝึกงาน/อินเทิร์นชิพ (ถ้ามี) ใน `app/data/profile.ts`
- [ ] แก้ case study ใน `app/data/projects.manual.ts` ให้เล่าเรื่องจริงของคุณ
- [ ] Deploy `mystore` ให้เป็น live demo (ตอนนี้มีแค่ Order ที่ live)
- [ ] Pin 3 repo บน GitHub profile + เขียน README อังกฤษ + เพิ่ม description/topics
- [ ] ทำ LinkedIn profile ให้ตรงกับเว็บนี้
- [ ] อัปโหลด `resume.pdf` ใหม่ (`npm run resume`) แล้วแก้ใน Cloudflare ไม่ได้ — แก้ `scripts/resume.html` แล้วรันใหม่
- [ ] รัน `npm run check:links && npm test && npm run build` ก่อน push

---

## 10. ปัญหาที่เจอบ่อย / Troubleshooting

**ได้ 404 ตอนเปิด `/projects/xxx` ตอน dev**
→ route dynamic ต้องมีอยู่ในรายการ `prerender` ซึ่งดึงจาก `manualProjects` อยู่แล้ว ถ้าเพิ่มโปรเจกต์ใหม่แล้วลืมเพิ่มในไฟล์ manual ให้เพิ่มแล้วรัน `npm run build` ใหม่

**Deploy แล้วไฟล์ static (pdf, png) โหลดไม่ขึ้น**
→ ตั้ง `BASE_PATH` ให้ตรงกับ path ที่ host ให้บริการ (ดูหัวข้อ 6.3)

**`npm run build` ขึ้น "rate limit exceeded"**
→ GitHub API จำกัด 60 req/ชั่วโมงสำหรับ unauthenticated — ตั้ง `GITHUB_TOKEN` หรือปล่อยให้ใช้ไฟล์ cache

**อยากให้ข้อมูล GitHub อัปเดตอัตโนมัติทุกวัน**
→ เพิ่ม schedule trigger ใน `.github/workflows/` (เช่น `cron: "0 6 * * *"`) แล้ว commit `github.json` กลับเข้า repo
