/**
 * Central site metadata for SEO.
 *
 * SITE_URL must be the FINAL production domain (e.g. "https://swapskill.com").
 * It is intentionally left empty until that domain is configured — never put a
 * preview, localhost, or temporary URL here. While empty, canonical/og:url/
 * og:image are emitted as root-relative paths, which crawlers resolve against
 * whatever origin serves the page.
 */
export const SITE_URL: string = ""; // TODO: set to the production domain once configured

export const SITE_NAME = "SwapSkill";
export const SITE_TITLE = "SwapSkill — Where Skills Meet Opportunity";
export const SITE_DESCRIPTION =
  "SwapSkill is the platform connecting students, startups, mentors, institutions/TPOs and companies through skill exchange, collaboration and real-world opportunities. Join the waitlist for early access.";

export const OG_IMAGE_PATH = "/og-swapskill.jpg";

/** Absolute URL when the production domain is set, otherwise a root-relative path. */
export function siteUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return SITE_URL ? `${SITE_URL.replace(/\/$/, "")}${normalized}` : normalized;
}

export const OG_IMAGE_URL = siteUrl(OG_IMAGE_PATH);
