/**
 * Central site metadata for SEO.
 *
 * SITE_URL is the FINAL production domain. Never put a preview, localhost, or
 * temporary URL here. canonical/og:url/og:image and the sitemap are all built
 * from this value.
 */
export const SITE_URL: string = "https://swapskill.in";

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
