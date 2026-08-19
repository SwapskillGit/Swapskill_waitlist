/**
 * Central site metadata for SEO and Google Search engine optimization.
 *
 * SITE_URL is the FINAL production domain. Never put a preview, localhost, or
 * temporary URL here. Canonical, og:url, og:image, schema.org graph and sitemap
 * are all built from this value.
 */
export const SITE_URL: string = "https://swapskill.in";

export const SITE_NAME = "SwapSkill";
export const SITE_TAGLINE =
  "Where Skills Meet Opportunity — Collaborative Skill Exchange & Talent Ecosystem";
export const SITE_TITLE =
  "SwapSkill — Where Skills Meet Opportunity | Skill Exchange & Proof of Work";
export const SITE_DESCRIPTION =
  "SwapSkill is the premier collaborative skill exchange platform connecting students, startups, mentors, institutions (TPOs), and companies. Gain real-world experience, earn verified Proof of Work certificates, collaborate on live projects, and access early-stage startup opportunities. Join the exclusive waitlist today.";

export const OG_IMAGE_PATH = "/og-swapskill.jpg";
export const LOGO_IMAGE_PATH = "/swapskill-logo.png";
export const LOGO_MARK_PATH = "/swapskill-mark.png";

/** Absolute URL when the production domain is set, otherwise a root-relative path. */
export function siteUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return SITE_URL ? `${SITE_URL.replace(/\/$/, "")}${normalized}` : normalized;
}

export const OG_IMAGE_URL = siteUrl(OG_IMAGE_PATH);
export const LOGO_IMAGE_URL = siteUrl(LOGO_IMAGE_PATH);
export const LOGO_MARK_URL = siteUrl(LOGO_MARK_PATH);

/**
 * Exhaustive keyword matrix for SEO rankings across Google, Bing, and AI search engines.
 */
export const SITE_KEYWORDS = [
  // Primary brand keywords
  "SwapSkill",
  "Swap Skill",
  "SwapSkill India",
  "SwapSkill platform",
  "SwapSkill waitlist",
  "swapskill.in",

  // Core value & category keywords
  "skill exchange platform",
  "collaborative skill ecosystem",
  "skill swap platform",
  "proof of work certificate",
  "verified proof of work",
  "experiential learning platform",
  "project based learning",
  "peer to peer skill sharing",
  "hands on experience",
  "practical skill development",

  // Student & Fresher keywords
  "student internships India",
  "real world project experience for students",
  "college student startup projects",
  "engineering student portfolio",
  "student developer opportunities",
  "hire student talent",
  "fresher job readiness",
  "proof of work for college students",
  "student freelancing platform",
  "learn by doing for students",

  // Startup & Entrepreneur keywords
  "hire student developers",
  "hire student developers for startup",
  "startup talent discovery",
  "early stage startup hiring",
  "find startup co creators",
  "student startup collaboration",
  "hire interns for startups",
  "reduce hiring friction for startups",
  "startup project collaborators",
  "find tech talent for MVP",
  "early stage tech talent India",
  "startup builder network",
  "hire freelance students for startups",

  // Mentor keywords
  "startup mentorship platform",
  "guide college students",
  "industry mentors India",
  "become a tech mentor",
  "mentor emerging talent",
  "student mentorship network",
  "guide early stage founders",
  "tech advisory for student projects",

  // Institution / TPO keywords
  "TPO college placement platform",
  "campus placement readiness",
  "university industry exposure",
  "college skill development partner",
  "training and placement officer tools",
  "college corporate tie ups",
  "improve engineering college placements",
  "practical student projects for TPOs",

  // Company & Recruiter keywords
  "skill verified hiring pipeline",
  "hire candidates by proof of work",
  "emerging talent recruitment",
  "competency based hiring platform",
  "future talent discovery",
  "pre vetted candidate pipeline",
  "hire freshers without resume screening",
  "proof of work hiring for developers",
];

export const SITE_CONTACT = {
  email: "swapskillss@gmail.com",
  phones: ["+91 8767327311", "+91 7875542000"],
  instagram: "https://www.instagram.com/swapskill_official",
};

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_FAQS: FaqItem[] = [
  {
    question: "What is SwapSkill and how does the skill exchange ecosystem work?",
    answer:
      "SwapSkill is a collaborative skill exchange and early talent ecosystem that bridges the gap between education, skills, and industry opportunities. It brings together five key groups: students seeking practical experience, startups looking for skilled talent, mentors guiding the next generation, institutions/TPOs aiming to boost placement readiness, and companies scouting pre-vetted candidates based on verified Proof of Work.",
  },
  {
    question: "How do students earn a verified Proof of Work certificate on SwapSkill?",
    answer:
      "Students collaborate on genuine projects with startups, solve real-world industry challenges, and receive mentor feedback. Upon successful project completion, SwapSkill issues a verifiable Proof of Work certificate that showcases tangible accomplishments, skills demonstrated, and mentor validation—giving students a massive advantage over traditional static resumes.",
  },
  {
    question: "How do entrepreneurs and startups find reliable student builders and tech talent on SwapSkill?",
    answer:
      "Startups and early-stage founders can post project-specific requirements (such as web/mobile development, UI/UX design, AI integration, or growth marketing). SwapSkill matches them with motivated, pre-screened student builders. Founders can test collaboration on live deliverables before making full-time hiring commitments, while accessing industry mentors to accelerate product execution with zero agency fees.",
  },
  {
    question: "Why is SwapSkill's Proof of Work more valuable for recruiters than traditional resumes?",
    answer:
      "Traditional resumes often suffer from keyword inflation and lack practical verification. SwapSkill's Proof of Work showcases verifiable project deliverables, live demos, repository contributions, and mentor feedback scorecards. This allows companies to assess real problem-solving capabilities, drastically cutting down hiring cycles and candidate mismatch.",
  },
  {
    question: "How does SwapSkill support Colleges, Universities, and Training & Placement Officers (TPOs)?",
    answer:
      "SwapSkill partners with educational institutions and TPOs to provide students with structured industry exposure, project-based learning, and direct corporate connections. Students graduate with demonstrable project portfolios, directly improving college placement rates and salary packages.",
  },
  {
    question: "How do Mentors participate and guide talent on SwapSkill?",
    answer:
      "Experienced industry professionals join as Mentors to guide aspiring builders, conduct project reviews, share architectural feedback, and scout emerging talent early. Mentors expand their leadership influence and contribute to building the next generation of builders.",
  },
  {
    question: "Is joining the SwapSkill waitlist free?",
    answer:
      "Yes, joining the SwapSkill waitlist is completely free. Early waitlist members get priority onboarding, exclusive early access features, and direct invitations to initial cohort projects and mentorship sessions.",
  },
];
