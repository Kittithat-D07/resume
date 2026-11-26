# Kittithat Khunklangsaeng — Software Engineer (Entry Level)

> Placeholder CV. Replace this file with a real PDF export at `public/resume.pdf`
> before you start sending the link to recruiters, then delete this file.

**Email** kittithat.kks@gmail.com · **Phone** 065-737-9283 · **GitHub** github.com/Kittithat-D07 · **LinkedIn** linkedin.com/in/kittithat-d07
**Location** Bangkok, Thailand

---

## Summary

Computer Engineering graduate (RMUTP, GPA 3.52) who builds full-stack web applications end to
end — database schema, API, UI, CI/CD, and deployment. Two flagship projects are live and public,
with English READMEs and real commit history.

## Education

**Royal Military Institute of Technology, Phra Nakhon (RMUTP)** — B.Eng. Computer Engineering
2024 – 2027 · GPA 3.52 · Bangkok, Thailand

Core coursework: databases, software architecture, computer networks, AI, general computer science

## Projects

### Restaurant QR Order System — 2026
Live: https://restaurant-qr-order-sigma.vercel.app · Source: https://github.com/Kittithat-D07/Order

**Stack** Next.js 14 · React 18 · TypeScript · Tailwind CSS 3 · shadcn/ui · Supabase · PostgreSQL · Vercel

- Full-stack scan-to-order web app opened from a QR code on the table: live menu by category,
  adjustable quantities, cart, and QR payment checkout.
- Three-tier permissions (admin / staff / customer) enforced with Supabase Row Level Security,
  not just client-side checks.
- Real-time inventory with an audit trail on every change, using transactions to keep carts consistent.
- Automated CI/CD: Supabase integration for migrations and Vercel deploys with a preview URL on
  every pull request.

### MyStore — E-commerce Platform — 2026
Source: https://github.com/Kittithat-D07/mystore

**Stack** Next.js 15 · TypeScript · Prisma · PostgreSQL · Docker · Tailwind CSS · Zod · bcryptjs · Vitest

- Clear route / lib / components / types split so the project is portable to other work.
- Complete schema (User, Product, Order, OrderItem) with a seed script and Docker Compose setup
  that runs after a clone.
- Zod validates input at every layer; bcryptjs hashes passwords instead of storing them.
- Auth flow, cart additions, and order creation covered by Vitest tests.

### Secure Auth — 2026
Source: https://github.com/Kittithat-D07/secure-auth

Salted hashing with constant-time comparison to blunt timing attacks, password strength checks,
expiring session tokens, and rate limiting against brute-force attempts.

### ECU HUD — 2026
Source: https://github.com/Kittithat-D07/ecu-hud

Framework-free canvas rendering of vehicle telemetry, readable at a glance, running from GitHub Pages.

### Fly — Travel Landing Page — 2025
Source: https://github.com/Kittithat-D07/Fly

Pure semantic HTML with strict typographic hierarchy and the lightest possible payload.

## Skills

**Frontend** React, Next.js (App Router), TypeScript, Tailwind CSS, JavaScript (ES2022+), HTML/CSS, shadcn/ui, Responsive Design
**Backend & Database** PostgreSQL, Supabase, Prisma ORM, REST API Design, Next.js Route Handlers, SQL Query Optimization, Auth (NextAuth / RBAC)
**DevOps & Tooling** Git & GitHub, Vercel, Docker, CI/CD (GitHub Actions), Vite, Linux / Shell
**Tools** Cursor / VS Code, GitHub Copilot, Figma (basics), Postman / Insomnia

## Experience

**Trainee / Independent Developer — Self-directed projects** (2025 – Present)

- Built a full-stack Restaurant QR Order System with Next.js, TypeScript and Supabase (PostgreSQL):
  shop menus, cart, and QR payment checkout, styled with Tailwind CSS 3 and shadcn/ui.
- Designed the database schema and REST APIs, including role-based access control and seed data
  for testing.
- Set up CI/CD with Supabase integration for migrations and automatic Vercel deploys with per-PR previews.

## How I work

1. Read the whole ticket and the existing code before changing anything.
2. Break work into small steps and commit something runnable each time.
3. Test the logic I think is most likely to break first.
4. Write a README so the next person can run it in five minutes.

## What I am looking for

A team that gives direct feedback, lets me work on real code, and has someone to ask when I get
stuck. I am ready to do the work and learn quickly.

## Currently learning

Unit Testing (Vitest) · Next.js Server Actions · System Design · English technical writing

---

*Replace this placeholder with your real CV PDF at `public/resume.pdf` before deploying.*
