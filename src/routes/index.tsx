import { createFileRoute } from "@tanstack/react-router";
import logoMark from "@/assets/swapskill-mark.png.asset.json";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  GraduationCap,
  Handshake,
  HelpCircle,
  Instagram,
  Landmark,
  Link2,
  Mail,
  Phone,
  Rocket,
  Sparkles,
  Target,
  TrendingUp,
  UserPlus,
  Users,
  Wrench,
} from "lucide-react";

import { AboutOrbit } from "@/components/background/AboutOrbit";
import { AmbientLayer } from "@/components/background/AmbientLayer";
import { HeroBackdrop } from "@/components/background/HeroBackdrop";
import { BuiltForEveryone } from "@/components/BuiltForEveryone";
import { WhySwapSkill } from "@/components/WhySwapSkill";
import { WhoItsForEcosystem } from "@/components/WhoItsForEcosystem";

import { Reveal } from "@/components/Reveal";
import { TiltCard } from "@/components/TiltCard";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { JoinWaitlistButton } from "@/components/waitlist/JoinWaitlistButton";
import { WaitlistDialog } from "@/components/waitlist/WaitlistDialog";
import { ROLE_VISUALS } from "@/components/waitlist/role-visuals";
import { WaitlistProvider, useWaitlist } from "@/components/waitlist/waitlist-context";
import {
  LOGO_IMAGE_URL,
  LOGO_MARK_URL,
  OG_IMAGE_URL,
  SITE_CONTACT,
  SITE_DESCRIPTION,
  SITE_FAQS,
  SITE_KEYWORDS,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_TITLE,
  siteUrl,
} from "@/lib/site";
import { cn } from "@/lib/utils";

const schemaOrgGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": siteUrl("/#website"),
      url: siteUrl("/"),
      name: SITE_NAME,
      headline: SITE_TAGLINE,
      description: SITE_DESCRIPTION,
      publisher: {
        "@id": siteUrl("/#organization"),
      },
      inLanguage: "en-IN",
    },
    {
      "@type": "Organization",
      "@id": siteUrl("/#organization"),
      name: SITE_NAME,
      url: siteUrl("/"),
      logo: {
        "@type": "ImageObject",
        url: LOGO_IMAGE_URL,
        width: "607",
        height: "143",
      },
      image: LOGO_MARK_URL,
      description: SITE_DESCRIPTION,
      sameAs: [SITE_CONTACT.instagram],
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+91-8767327311",
          contactType: "customer support",
          email: SITE_CONTACT.email,
          areaServed: "IN",
          availableLanguage: ["English", "Hindi"],
        },
      ],
      knowsAbout: [
        "Skill Exchange",
        "Experiential Learning",
        "Student Internships",
        "Startup Hiring",
        "Proof of Work Verification",
        "College Placements",
        "Peer-to-Peer Learning",
        "Career Readiness",
      ],
    },
    {
      "@type": "WebApplication",
      "@id": siteUrl("/#app"),
      name: "SwapSkill Platform",
      applicationCategory: ["EducationalApplication", "BusinessApplication"],
      operatingSystem: "All",
      browserRequirements: "Requires JavaScript. Requires HTML5.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        description: "Free Early Access Waitlist Registration",
      },
      featureList: [
        "Verified Proof of Work Certificate",
        "Student-Startup Collaboration",
        "Peer-to-Peer Skill Swapping",
        "Industry Mentorship & Feedback",
        "College & TPO Placement Readiness",
        "Early Talent Discovery Pipeline",
      ],
    },
    {
      "@type": "FAQPage",
      "@id": siteUrl("/#faq"),
      mainEntity: SITE_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": siteUrl("/#breadcrumb"),
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: siteUrl("/"),
        },
      ],
    },
    {
      "@type": "ItemList",
      "@id": siteUrl("/#ecosystem-tracks"),
      name: "SwapSkill Ecosystem Tracks",
      description: "Tailored skill exchange and collaboration tracks for every persona in the ecosystem.",
      itemListElement: [
        {
          "@type": "Service",
          position: 1,
          name: "SwapSkill for Startups & Entrepreneurs",
          description: "Connect with high-aptitude student developers, designers, and marketers. Accelerate MVP execution and test collaboration before hiring.",
          provider: { "@id": siteUrl("/#organization") },
          serviceType: "Startup Talent Discovery & Project Collaboration",
        },
        {
          "@type": "EducationalOccupationalProgram",
          position: 2,
          name: "SwapSkill for Students & Builders",
          description: "Gain hands-on experience by collaborating on live startup projects, earning verifiable Proof of Work certificates, and learning from industry mentors.",
          provider: { "@id": siteUrl("/#organization") },
          educationalProgramMode: "Experiential Project-Based Learning",
        },
        {
          "@type": "Service",
          position: 3,
          name: "SwapSkill for Mentors & Industry Leaders",
          description: "Guide aspiring builders, conduct technical project reviews, and scout emerging top 1% talent early.",
          provider: { "@id": siteUrl("/#organization") },
          serviceType: "Industry Mentorship & Advisory",
        },
        {
          "@type": "Service",
          position: 4,
          name: "SwapSkill for Institutions & TPOs",
          description: "Partner with universities and Training & Placement Officers to boost campus placement readiness through real industry project exposure.",
          provider: { "@id": siteUrl("/#organization") },
          serviceType: "Campus Placement Readiness & Corporate Ties",
        },
        {
          "@type": "Service",
          position: 5,
          name: "SwapSkill for Companies & Recruiters",
          description: "Hire pre-vetted candidates evaluated on genuine deliverables, GitHub contributions, and Proof of Work rather than inflated resumes.",
          provider: { "@id": siteUrl("/#organization") },
          serviceType: "Proof of Work Competency-Based Hiring Pipeline",
        },
      ],
    },
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESCRIPTION },
      { name: "keywords", content: SITE_KEYWORDS.join(", ") },
      { property: "og:title", content: SITE_TITLE },
      { property: "og:description", content: SITE_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: siteUrl("/") },
      { property: "og:image", content: OG_IMAGE_URL },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "SwapSkill — Where Skills Meet Opportunity" },
      { property: "og:locale", content: "en_IN" },
      { property: "og:locale:alternate", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: SITE_TITLE },
      { name: "twitter:description", content: SITE_DESCRIPTION },
      { name: "twitter:image", content: OG_IMAGE_URL },
      { name: "twitter:image:alt", content: "SwapSkill — Where Skills Meet Opportunity" },
    ],
    links: [{ rel: "canonical", href: siteUrl("/") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(schemaOrgGraph),
      },
    ],
  }),
  component: Index,
});

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#built-for-everyone", label: "Roles" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#who-its-for", label: "Ecosystem" },
  { href: "#faq", label: "FAQ" },
];

const NEEDS = [
  {
    Icon: GraduationCap,
    title: "Students",
    text: "Students need experience.",
    iconClass: "bg-student-soft text-student",
  },
  {
    Icon: Rocket,
    title: "Startups",
    text: "Startups need skilled people.",
    iconClass: "bg-startup-soft text-startup",
  },
  {
    Icon: Landmark,
    title: "Institutions / TPOs",
    text: "Institutions want stronger industry exposure.",
    iconClass: "bg-institution-soft text-institution",
  },
  {
    Icon: Users,
    title: "Mentors",
    text: "Mentors want to guide talent.",
    iconClass: "bg-mentor-soft text-mentor",
  },
  {
    Icon: Building2,
    title: "Companies",
    text: "Companies need emerging talent.",
    iconClass: "bg-company-soft text-company",
  },
];

const STEPS = [
  {
    Icon: UserPlus,
    title: "Join SwapSkill",
    body: "Sign up and tell us which role fits you best.",
  },
  {
    Icon: Sparkles,
    title: "Create / Showcase Your Skills",
    body: "Set up your profile and highlight what you bring to the table.",
  },
  {
    Icon: Handshake,
    title: "Connect & Collaborate",
    body: "Get matched with the right people, teams and opportunities.",
  },
  {
    Icon: TrendingUp,
    title: "Build Experience & Opportunities",
    body: "Turn collaboration into real experience, growth and outcomes.",
  },
];

function Logo({ className = "" }: { className?: string }) {
  return (
    <a
      href="#top"
      aria-label="SwapSkill — Where Skills Meet Opportunity"
      className={`group inline-flex items-center transition-opacity hover:opacity-90 active:scale-[0.98] ${className}`}
    >
      <img
        src="/swapskill-logo.png"
        alt="SwapSkill — Where Skills Meet Opportunity"
        className="h-8 w-auto object-contain sm:h-9"
        width={152}
        height={36}
        loading="eager"
        decoding="async"
      />
    </a>
  );
}

function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <nav
        aria-label="Main Navigation"
        className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3.5 sm:px-6 lg:grid-cols-3"
      >
        <Logo />
        <div className="hidden items-center justify-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium text-foreground/80 transition-colors hover:bg-muted hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex justify-end">
          <JoinWaitlistButton className="h-11 rounded-full px-5 text-sm font-semibold shadow-sm" />
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden">
      {/* Layered ambient depth — purely decorative */}
      <HeroBackdrop />

      <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:py-32">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Early Access Waitlist
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-6xl">
            Where Skills Meet Opportunity.
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">
            SwapSkill connects students, startups, mentors, institutions, and companies through
            collaborative skill exchange, real projects, and verified Proof of Work.
          </p>
        </Reveal>
        <Reveal delay={0.15} className="mt-9 flex justify-center">
          <JoinWaitlistButton
            size="lg"
            className="h-13 rounded-full px-7 text-base font-semibold shadow-raised transition-all duration-300 hover:-translate-y-0.5 hover:shadow-elevated active:translate-y-0"
          >
            Join the Waitlist
          </JoinWaitlistButton>
        </Reveal>

        <Reveal delay={0.2} className="mt-12">
          <p className="text-sm font-medium text-muted-foreground">A collaborative ecosystem for</p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {ROLE_VISUALS.map(({ id, label, Icon, iconClass }) => (
              <span key={id} className="group inline-flex items-center gap-2">
                <span
                  className={cn(
                    "grid h-8 w-8 place-items-center rounded-lg shadow-sm transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105",
                    iconClass,
                  )}
                  aria-hidden
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-sm font-bold tracking-tight">
                  {label === "Institution / TPO"
                    ? "Institutions / TPOs"
                    : label === "Company"
                      ? "Companies"
                      : `${label}s`}
                </span>
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function About() {
  return (
    <section
      id="about"
      className="relative isolate overflow-hidden border-t border-border bg-gradient-to-b from-background to-muted/20 py-24"
    >
      <AboutOrbit />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:max-w-6xl lg:pl-[22rem] lg:pr-8">
        <p className="text-center text-sm font-semibold uppercase tracking-[0.18em] text-primary">
          <span aria-hidden className="mr-2">
            &#10022;
          </span>
          What is SwapSkill?
          <span aria-hidden className="ml-2">
            &#10022;
          </span>
        </p>
        <h2 className="mx-auto mt-4 max-w-3xl text-center text-3xl font-bold tracking-tight sm:text-5xl">
          A collaborative skill ecosystem, not just another platform.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-center text-lg leading-relaxed text-muted-foreground">
          SwapSkill connects students, startups, mentors, institutions and companies through skills,{" "}
          <span className="rounded-md bg-student-soft/70 px-1.5 py-0.5 text-foreground/80">
            real-world experience,
          </span>{" "}
          <span className="rounded-md bg-company-soft/70 px-1.5 py-0.5 text-foreground/80">
            meaningful collaboration
          </span>{" "}
          and{" "}
          <span className="rounded-md bg-mentor-soft/70 px-1.5 py-0.5 text-foreground/80">
            new opportunities.
          </span>
        </p>

        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {NEEDS.map(({ Icon, title, text, iconClass }, index) => (
            <TiltCard
              key={title}
              delay={index * 0.06}
              intensity={4}
              lift={5}
              className={cn(
                "group surface-sheen flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft transition-shadow duration-300 hover:shadow-raised",
                index === NEEDS.length - 1 && "sm:col-span-2 sm:mx-auto sm:w-[calc(50%-0.5rem)]",
              )}
            >
              <span
                className={cn(
                  "grid h-12 w-12 shrink-0 place-items-center rounded-2xl transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105",
                  iconClass,
                )}
              >
                <Icon className="h-6 w-6" aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block font-bold tracking-tight">{title}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{text}</span>
              </span>
            </TiltCard>
          ))}
        </div>

        <p className="mt-12 text-center text-muted-foreground">
          SwapSkill brings these different groups together — in one place.
        </p>
      </div>
    </section>
  );
}

function JourneyEdges() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <svg
        viewBox="0 0 200 600"
        preserveAspectRatio="none"
        className="absolute -left-10 top-0 hidden h-full w-[16vw] min-w-[180px] text-foreground/25 md:block"
        fill="none"
      >
        <path
          d="M182 20 C 60 120, 120 260, 40 360 C -10 430, 90 500, 150 580"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="3 7"
        />
      </svg>
      <svg
        viewBox="0 0 200 600"
        preserveAspectRatio="none"
        className="absolute -right-10 top-0 hidden h-full w-[16vw] min-w-[180px] text-foreground/25 md:block"
        fill="none"
      >
        <path
          d="M18 20 C 140 120, 80 260, 160 360 C 210 430, 110 500, 50 580"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="3 7"
        />
      </svg>
    </div>
  );
}

function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative isolate overflow-hidden border-t border-border bg-background py-24 sm:py-28"
    >
      <JourneyEdges />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
          How it works
        </p>
        <h2 className="mt-4 text-center text-3xl font-bold tracking-tight sm:text-5xl">
          Getting started is simple.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-center text-lg text-muted-foreground">
          A quick look at the SwapSkill journey — the full experience unlocks at launch.
        </p>

        <div className="relative mt-16 sm:mt-20">
          {/* dotted connection line + nodes (desktop) */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-[92px] hidden lg:block"
          >
            <div className="absolute left-[12.5%] right-[12.5%] top-1/2 -translate-y-1/2 border-t border-dashed border-border" />
            {[25, 50, 75].map((left) => (
              <span
                key={left}
                className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground/25"
                style={{ left: `${left}%` }}
              />
            ))}
            {[0, 1, 2].map((segment) => (
              <span
                key={`travel-${segment}`}
                className="journey-travel absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-foreground/70"
                style={{ animationDelay: `${segment * 3}s` }}
              />
            ))}
          </div>
          {/* vertical connection line (mobile / tablet) */}
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-10 left-1/2 top-10 -translate-x-1/2 border-l border-dashed border-border sm:hidden"
          />

          <ol className="relative grid gap-14 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4">
            {STEPS.map(({ Icon, title, body }, index) => (
              <Reveal
                as="li"
                key={title}
                delay={index * 0.1}
                className="group flex flex-col items-center text-center"
              >
                <span className="text-4xl font-bold tracking-tight sm:text-5xl">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="relative mt-6 grid h-[88px] w-[88px] place-items-center rounded-full border border-border/60 bg-background text-foreground shadow-raised transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-elevated">
                  <Icon className="h-8 w-8" strokeWidth={1.5} aria-hidden />
                </span>
                <span aria-hidden className="mt-7 block h-px w-8 bg-foreground/70" />
                <h3 className="mt-5 max-w-[15rem] text-lg font-bold tracking-tight">{title}</h3>
                <p className="mt-3 max-w-[16rem] text-muted-foreground">{body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

const ECOSYSTEM_AUDIENCE = [
  {
    id: "student" as const,
    title: "Students",
    body: "Learn, collaborate and gain real-world experience.",
    cta: "Explore as Student",
  },
  {
    id: "startup" as const,
    title: "Startups",
    body: "Find skilled talent to collaborate on projects and build faster.",
    cta: "Explore as Startup",
  },
  {
    id: "company" as const,
    title: "Companies",
    body: "Discover talent, collaborate and build strong teams.",
    cta: "Explore as Company",
  },
  {
    id: "institution" as const,
    title: "Institutions / TPOs",
    body: "Empower students with skills, exposure and real opportunities.",
    cta: "Explore as Institution / TPO",
  },
  {
    id: "mentor" as const,
    title: "Mentors",
    body: "Share your experience and shape the next generation.",
    cta: "Explore as Mentor",
  },
];

function WhoItsFor() {
  const { openWaitlist, selectRole } = useWaitlist();

  return (
    <section
      id="who-its-for"
      className="relative isolate overflow-hidden border-t border-border bg-gradient-to-b from-muted/40 via-background to-background py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-center text-sm font-semibold uppercase tracking-[0.18em] text-primary">
          <span aria-hidden className="mr-2 opacity-60">
            &#8226;&#8226;&#8226;
          </span>
          Who it's for
          <span aria-hidden className="ml-2 opacity-60">
            &#8226;&#8226;&#8226;
          </span>
        </p>
        <h2 className="mt-4 text-center text-3xl font-bold tracking-tight sm:text-5xl">
          Who is SwapSkill for?
        </h2>
        <p className="mt-5 text-center text-lg text-muted-foreground">
          One ecosystem, five roles — find where you fit.
        </p>

        <WhoItsForEcosystem
          items={ECOSYSTEM_AUDIENCE}
          onSelect={(role) => {
            selectRole(role);
            openWaitlist();
          }}
        />
      </div>
    </section>
  );
}

function FAQSection() {
  return (
    <section
      id="faq"
      className="relative isolate overflow-hidden border-t border-border bg-gradient-to-b from-background via-muted/20 to-background py-24 sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            <span aria-hidden className="mr-2">
              &#10022;
            </span>
            Frequently Asked Questions
            <span aria-hidden className="ml-2">
              &#10022;
            </span>
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
            Everything you need to know about SwapSkill.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Clear answers about our skill ecosystem, proof-of-work certificates, startup
            collaboration, and early access.
          </p>
        </div>

        <div className="mt-14 rounded-3xl border border-border/80 bg-card p-6 shadow-raised backdrop-blur-sm sm:p-8">
          <Accordion type="single" collapsible className="w-full">
            {SITE_FAQS.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`item-${index}`}
                className={cn("border-border/60", index === SITE_FAQS.length - 1 && "border-b-0")}
              >
                <AccordionTrigger className="text-left text-base font-semibold transition-colors hover:text-primary sm:text-lg">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="mt-10 text-center">
          <p className="text-sm text-muted-foreground">
            Have more questions? Reach us directly at{" "}
            <a
              href={`mailto:${SITE_CONTACT.email}`}
              className="font-medium text-foreground underline underline-offset-4 transition-colors hover:text-primary"
            >
              {SITE_CONTACT.email}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="border-t border-border py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="relative isolate overflow-hidden rounded-[2rem] bg-foreground px-6 py-20 text-center text-background shadow-elevated sm:px-16">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70%_90%_at_50%_0%,color-mix(in_oklab,var(--color-background)_14%,transparent),transparent_70%)]"
          />
          <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight sm:text-5xl">
            Be among the first to experience SwapSkill.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-background/70">
            SwapSkill is getting ready to launch. Join the waitlist and be part of the community
            from the beginning.
          </p>
          <div className="mt-10 flex justify-center">
            <JoinWaitlistButton
              size="lg"
              variant="secondary"
              className="h-13 rounded-full bg-background px-7 text-base font-semibold text-foreground shadow-raised transition-all duration-300 hover:-translate-y-0.5 hover:bg-background/90"
            >
              Join the Waitlist
            </JoinWaitlistButton>
          </div>
          <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-background/60">
            {ROLE_VISUALS.map(({ id, label, Icon }) => (
              <li key={id} className="inline-flex items-center gap-2">
                <Icon className="h-4 w-4" aria-hidden />
                {label === "Institution / TPO"
                  ? "Institutions / TPOs"
                  : label === "Company"
                    ? "Companies"
                    : `${label}s`}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
        <Logo />
        <div className="flex flex-col items-center gap-3 text-sm text-muted-foreground sm:flex-row sm:items-center sm:gap-6">
          <a
            href="mailto:swapskillss@gmail.com"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <Mail className="size-4" />
            <span>swapskillss@gmail.com</span>
          </a>
          <div className="flex items-center gap-3">
            <a
              href="tel:+918767327311"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
            >
              <Phone className="size-4" />
              <span>+91 8767327311</span>
            </a>
            <span className="hidden text-border sm:inline">·</span>
            <a
              href="tel:+917875542000"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
            >
              <Phone className="size-4" />
              <span>+91 7875542000</span>
            </a>
          </div>
          <a
            href="https://www.instagram.com/swapskill_official"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="SwapSkill on Instagram"
            className="inline-flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:text-foreground"
          >
            <Instagram className="size-4" />
          </a>
        </div>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} SwapSkill. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <WaitlistProvider>
      <SiteHeader />
      <main className="bg-background">
        <Hero />
        <About />
        <BuiltForEveryone />
        <HowItWorks />
        <WhySwapSkill />
        <WhoItsFor />
        <FAQSection />
        <FinalCta />
      </main>
      <SiteFooter />
      <WaitlistDialog />
    </WaitlistProvider>
  );
}
