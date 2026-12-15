import type { Config } from "@react-router/dev/config";
import { manualProjects } from "./app/data/projects.manual";

/**
 * ระบุ path ที่ต้อง prerender ให้ชัดเจน เพราะ route ที่มีพารามิเตอร์แบบ dynamic
 * (เช่น /projects/:slug) จะไม่ถูก prerender อัตโนมัติ
 */
export default {
  // Static output only: no runtime server, every public route is pre-rendered
  // to HTML at build time so recruiters and crawlers can read the content
  // without executing JavaScript.
  ssr: false,
  prerender: [
    "/",
    ...manualProjects
      .filter((project) => project.showcase !== "hidden")
      .map((project) => `/projects/${project.slug}`),
  ],

  /**
   * ตั้ง basename ให้ตรงกับ `base` ใน vite.config.ts
   * - โดเมนราก: "/" (default)
   * - GitHub Pages: "/ชื่อ-repo/" ตามคำสั่งใน README
   */
  basename: process.env.BASE_PATH || "/",
} satisfies Config;
