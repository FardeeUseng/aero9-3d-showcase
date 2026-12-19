export const SITE_NAME = "AERO-9";
export const SITE_TITLE = "AERO-9 — Sound, Refined.";
export const SITE_DESCRIPTION =
  "Active Noise Cancelling / Hi-Res Audio. Experience the AERO-9 brushed titanium wireless over-ear headphones in real-time interactive 3D.";

export function getSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ??
    process.env.VERCEL_PROJECT_PRODUCTION_URL ??
    process.env.VERCEL_URL ??
    "http://localhost:3000";

  const trimmed = raw.trim().replace(/\/+$/, "");
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }

  return `https://${trimmed}`;
}
