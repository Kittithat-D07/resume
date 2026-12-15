/**
 * Canonical public URL of the deployed site.
 * Override at build time with VITE_SITE_URL (e.g. a custom domain).
 */
const FALLBACK = "https://resume-chi-beryl-35.vercel.app";

export const SITE_URL = (import.meta.env.VITE_SITE_URL || FALLBACK).replace(/\/$/, "");
