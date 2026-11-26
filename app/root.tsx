import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  type LinksFunction,
} from "react-router";
import type { ReactNode } from "react";

import "./styles/app.css";
import { ThemeProvider } from "~/context/theme";
import { LocaleProvider } from "~/context/locale";
import { ToastProvider } from "~/components/ui/Toast";
import { Nav } from "~/components/layout/Nav";
import { Footer } from "~/components/layout/Footer";
import { ScrollProgress } from "~/components/layout/ScrollProgress";
import { CommandPalette } from "~/components/playful/CommandPalette";
import { KonamiCode } from "~/components/playful/KonamiCode";
import { AchievementTracker } from "~/components/playful/AchievementTracker";
import { profile } from "~/data/profile";
import { withBase } from "~/utils/base";

export const links: LinksFunction = () => [
  { rel: "icon", href: withBase("/favicon.svg"), type: "image/svg+xml" },
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&family=Kanit:wght@500;600;700;800&display=swap",
  },
];

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="th" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#fafaf9" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#0c0a09" media="(prefers-color-scheme: dark)" />
        <Meta />
        <Links />
      </head>
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          <LocaleProvider>
            <ToastProvider>
              <a
                href="#main"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[var(--color-ink)] focus:px-4 focus:py-2 focus:text-sm focus:text-[var(--color-canvas)]"
              >
                ข้ามไปยังเนื้อหาหลัก / Skip to main content
              </a>

              <ScrollProgress />
              <Nav />

              <main id="main">{children}</main>

              <Footer />
              <CommandPalette />
              <KonamiCode />
              <AchievementTracker />
            </ToastProvider>
          </LocaleProvider>
        </ThemeProvider>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: { error: unknown }) {
  let message = "Something went wrong";
  let title = "Error";

  if (isRouteErrorResponse(error)) {
    title = `${error.status} ${error.statusText}`;
    message = error.status === 404 ? "ไม่พบหน้าที่คุณกำลังมองหา" : error.statusText;
  } else if (error instanceof Error) {
    message = error.message;
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="font-mono text-sm text-[var(--color-accent-strong)]">{title}</p>
      <h1 className="text-3xl font-bold tracking-tight">{message}</h1>
      <p className="max-w-md text-sm text-[var(--color-ink-soft)]">
        {profile.name.en} · {profile.role.en}
      </p>
      <a
        href="/"
        className="rounded-full bg-[var(--color-ink)] px-4 py-2.5 text-sm font-medium text-[var(--color-canvas)]"
      >
        กลับหน้าแรก / Back home
      </a>
    </div>
  );
}
