import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

/**
 * Base path ของเว็บ
 * - ค่า default "/" = โดเมนราก (Cloudflare Pages / Vercel)
 * - ตั้งเป็น "/ชื่อ-repo/" เมื่อ deploy บน GitHub Pages (ดูคำสั่งใน README)
 */
const base = process.env.BASE_PATH || "/";

export default defineConfig({
  base,
  plugins: [tailwindcss(), reactRouter()],
  resolve: {
    // Vite 8 รองรับการ resolve path จาก tsconfig natively
    tsconfigPaths: true,
  },
});
