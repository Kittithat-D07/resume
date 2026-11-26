/**
 * ตัวช่วยสำหรับ path ของไฟล์ static
 * ---------------------------------------------------------------------------
 * `import.meta.env.BASE_URL` มาจาก `base` ใน vite.config.ts
 * - ค่า default "/" -> ใช้กับโดเมนราก (Cloudflare Pages / Vercel)
 * - ค่า "/repo-name/" -> ใช้กับ GitHub Pages
 *
 * React Router จัดการ path ของ <Link> ให้เองอยู่แล้ว (ผ่าน basename)
 * แต่ไฟล์ static (pdf, png, xml) ต้อง prefix ด้วยมือ เลยมีฟังก์ชันนี้
 */

export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || "/";
  if (!path.startsWith("/")) return path;
  const normalizedBase = base.endsWith("/") ? base : `${base}/`;
  return `${normalizedBase}${path.slice(1)}`;
}
