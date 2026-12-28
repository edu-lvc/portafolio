import type { Locale } from "@/content/types";

/**
 * Public origin for canonical, Open Graph and sitemap URLs.
 * 1. NEXT_PUBLIC_SITE_URL, once the final domain is confirmed.
 * 2. The origin AWS Amplify assigns to the environment, when it provides one.
 * 3. localhost, so a local build never advertises a domain that does not exist.
 */
function resolveSiteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) return configured.replace(/\/+$/, "");

  const amplify = process.env.AMPLIFY_APP_URL?.trim();
  return amplify ? amplify.replace(/\/+$/, "") : "http://localhost:3000";
}

export const site = {
  url: resolveSiteUrl(),
  name: "Eduardo Felipe Jurado Ramos",
  shortName: "Eduardo Felipe Jurado",
  email: "eduardoj2056@gmail.com",
  github: "https://github.com/edu-lvc",
  linkedin:
    "https://www.linkedin.com/in/eduardo-felipe-jurado-ramos-a3b143251/",
  /** Spanish PDF in public/. */
  cv: "/eduardo-felipe-jurado-cv.pdf",
  githubUser: "edu-lvc",
  /** Last manual check of the saved pull request list. */
  verifiedOn: "2026-12-27T12:00:00-05:00",
  location: {
    en: "David, Chiriquí, Panama",
    es: "David, Chiriquí, Panamá",
  } satisfies Record<Locale, string>,
} as const;
