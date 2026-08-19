import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Award,
  Briefcase,
  Building2,
  ClipboardCheck,
  Compass,
  Folder,
  GraduationCap,
  Handshake,
  Heart,
  Landmark,
  Lightbulb,
  Link2,
  Network,
  Rocket,
  Search,
  Sparkles,
  Target,
  TrendingUp,
  UserCheck,
  Users,
} from "lucide-react";

import { ROLE_VISUALS } from "@/components/waitlist/role-visuals";
import type { WaitlistRole } from "@/lib/waitlist-config";
import { cn } from "@/lib/utils";

const TAB_LABELS: Record<WaitlistRole, string> = {
  student: "Students",
  startup: "Startups & Founders",
  mentor: "Mentors",
  institution: "Institutions / TPOs",
  company: "Companies",
};

/** short label used inside the ecosystem visual */
const NODE_LABELS: Record<WaitlistRole, string> = {
  student: "STUDENTS",
  startup: "STARTUPS & FOUNDERS",
  mentor: "MENTORS",
  institution: "INSTITUTIONS / TPOs",
  company: "COMPANIES",
};

const ROLE_COLOR: Record<WaitlistRole, string> = {
  student: "var(--color-student)",
  startup: "var(--color-startup)",
  mentor: "var(--color-mentor)",
  institution: "var(--color-institution)",
  company: "var(--color-company)",
};

interface RoleContent {
  headline: string;
  /** phrase inside headline rendered in the role's accent colour */
  accent: string;
  points: { text: string; Icon: LucideIcon }[];
  closing: [string, string];
}

const ROLE_CONTENT: Record<WaitlistRole, RoleContent> = {
  student: {
    headline:
      "Learn, collaborate and gain real-world experience by applying your skills to live startup projects.",
    accent: "real-world experience",
    points: [
      { text: "Earn verifiable Proof of Work certificates", Icon: Award },
      { text: "Collaborate on live startup projects & build tangible portfolios", Icon: Folder },
      { text: "Swap skills peer-to-peer with other motivated builders", Icon: Sparkles },
      { text: "Direct connections to startup founders and hiring companies", Icon: Handshake },
      { text: "Get architectural guidance and 1-on-1 feedback from mentors", Icon: Compass },
      { text: "Stand out in tech hiring with proven project deliverables", Icon: UserCheck },
    ],
    closing: ["experience", "opportunities"],
  },
  startup: {
    headline:
      "Find skilled student builders and emerging talent to accelerate MVP development and build your core team.",
    accent: "accelerate MVP development",
    points: [
      { text: "Discover high-aptitude student developers, designers & marketers", Icon: Search },
      { text: "Post project-specific requirements with zero recruiter overhead", Icon: ClipboardCheck },
      { text: "Test collaboration on real deliverables before making full-time hires", Icon: Handshake },
      { text: "Accelerate MVP and feature development rapidly", Icon: Rocket },
      { text: "Build an early talent pipeline of proven contributors", Icon: Target },
      { text: "Get technical advisory and sanity checks from industry mentors", Icon: Compass },
    ],
    closing: ["talent", "collaboration"],
  },
  mentor: {
    headline:
      "Share your expertise, guide emerging talent and scout early-stage innovative builders.",
    accent: "guide emerging talent",
    points: [
      { text: "Guide ambitious student builders on real-world projects", Icon: Compass },
      { text: "Conduct technical code reviews and architectural advisories", Icon: Lightbulb },
      { text: "Scout top 1% emerging talent and promising early startups", Icon: Target },
      { text: "Build high-impact professional relationships across the ecosystem", Icon: Network },
      { text: "Give back to the developer and student community", Icon: Heart },
    ],
    closing: ["guidance", "impact"],
  },
  institution: {
    headline:
      "Help students build industry-ready skills, gain practical exposure and boost campus placement outcomes.",
    accent: "industry-ready skills",
    points: [
      { text: "Integrate live corporate and startup projects into college cohorts", Icon: Building2 },
      { text: "Boost student employability with verifiable Proof of Work portfolios", Icon: GraduationCap },
      { text: "Establish direct industry-institute collaboration pipelines", Icon: Link2 },
      { text: "Track student skill progression, project deliverables, and readiness", Icon: TrendingUp },
    ],
    closing: ["exposure", "placement readiness"],
  },
  company: {
    headline:
      "Discover pre-vetted candidates evaluated on genuine deliverables, GitHub code, and Proof of Work.",
    accent: "genuine deliverables",
    points: [
      { text: "Access pre-screened freshers with verifiable Proof of Work", Icon: Search },
      { text: "Evaluate candidates on real deliverables instead of inflated resumes", Icon: UserCheck },
      { text: "Test collaboration through micro-projects before extending offers", Icon: Handshake },
      { text: "Build a reliable, high-retention early talent hiring pipeline", Icon: Users },
    ],
    closing: ["skills", "hiring outcomes"],
  },
};

const ORDER: WaitlistRole[] = ["student", "startup", "mentor", "institution", "company"];

/** highlight the accent phrase inside the headline */
function Headline({ text, accent, color }: { text: string; accent: string; color: string }) {
  const at = text.indexOf(accent);
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <span style={{ color }}>{accent}</span>
      {text.slice(at + accent.length)}
    </>
  );
}

/** satellite ring positions (degrees, y-down) for the four non-active roles */
const SATELLITES = [-140, -40, 40, 140];

function Ecosystem({ active }: { active: WaitlistRole }) {
  const others = ORDER.filter((r) => r !== active);
  const ActiveIcon = ROLE_VISUALS.find((r) => r.id === active)!.Icon;

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[26rem]">
      {/* orbital rings */}
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden>
        <ellipse
          cx="200"
          cy="200"
          rx="170"
          ry="150"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="3 8"
          className="text-foreground/15 orbit-spin-slow"
          style={{ transformOrigin: "200px 200px" }}
        />
        <ellipse
          cx="200"
          cy="200"
          rx="110"
          ry="96"
          fill="none"
          stroke={ROLE_COLOR[active]}
          strokeOpacity="0.35"
          strokeWidth="1"
          strokeDasharray="2 7"
          className="orbit-spin-reverse"
          style={{ transformOrigin: "200px 200px" }}
        />
        {SATELLITES.map((deg, i) => {
          const a = (deg * Math.PI) / 180;
          const x = 200 + 170 * Math.cos(a);
          const y = 200 + 150 * Math.sin(a);
          return (
            <line
              key={i}
              x1="200"
              y1="200"
              x2={x}
              y2={y}
              stroke={ROLE_COLOR[others[i]!]}
              strokeOpacity="0.22"
              strokeWidth="1"
              strokeDasharray="2 6"
            />
          );
        })}
      </svg>

      {/* central audience */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div
          key={active}
          className="animate-scale-in grid place-items-center rounded-[2rem] border border-border/60 bg-card/90 shadow-elevated backdrop-blur-sm eco-float"
          style={{
            width: 128,
            height: 128,
            color: ROLE_COLOR[active],
            boxShadow: `0 24px 60px -24px color-mix(in oklab, ${ROLE_COLOR[active]} 55%, transparent)`,
          }}
        >
          <ActiveIcon className="h-12 w-12" strokeWidth={1.6} aria-hidden />
        </div>
        <p
          className="mt-3 text-center text-[10px] font-bold tracking-[0.16em]"
          style={{ color: ROLE_COLOR[active] }}
        >
          {NODE_LABELS[active]}
        </p>
      </div>

      {/* satellites */}
      {others.map((role, i) => {
        const deg = SATELLITES[i]!;
        const a = (deg * Math.PI) / 180;
        const x = 50 + (170 * Math.cos(a) * 100) / 400;
        const y = 50 + (150 * Math.sin(a) * 100) / 400;
        const Icon = ROLE_VISUALS.find((r) => r.id === role)!.Icon;
        return (
          <div
            key={role}
            className="absolute -translate-x-1/2 -translate-y-1/2 text-center transition-all duration-500"
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            <span
              className="eco-float mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-border/60 bg-card shadow-soft"
              style={{ color: ROLE_COLOR[role], animationDelay: `${i * 0.6}s` }}
            >
              <Icon className="h-6 w-6" strokeWidth={1.7} aria-hidden />
            </span>
            <p className="mt-1.5 text-[9px] font-semibold tracking-[0.14em] text-muted-foreground">
              {NODE_LABELS[role]}
            </p>
          </div>
        );
      })}
    </div>
  );
}

export function BuiltForEveryone() {
  const [active, setActive] = useState<WaitlistRole>("student");
  const visual = ROLE_VISUALS.find((r) => r.id === active)!;
  const content = ROLE_CONTENT[active];
  const { Icon } = visual;
  const color = ROLE_COLOR[active];

  return (
    <section
      id="built-for-everyone"
      className="relative isolate overflow-hidden border-t border-border bg-gradient-to-b from-muted/40 via-background to-background py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-center text-3xl font-bold tracking-tight sm:text-5xl">
          Built differently for <span style={{ color }}>everyone</span>.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-muted-foreground">
          Choose your path and see how SwapSkill creates real impact for you.
        </p>

        <div
          role="tablist"
          aria-label="Roles"
          className="mt-10 flex flex-wrap justify-center gap-3"
        >
          {ROLE_VISUALS.map((role) => {
            const RoleIcon = role.Icon;
            const isActive = role.id === active;
            return (
              <button
                key={role.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(role.id)}
                className={cn(
                  "inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5",
                  isActive
                    ? "border-transparent text-background shadow-raised"
                    : "border-border bg-card text-foreground shadow-soft hover:bg-accent hover:shadow-raised",
                )}
                style={
                  isActive
                    ? {
                        backgroundColor: ROLE_COLOR[role.id],
                        boxShadow: `0 12px 30px -12px color-mix(in oklab, ${ROLE_COLOR[role.id]} 70%, transparent)`,
                      }
                    : undefined
                }
              >
                <RoleIcon
                  className="h-4 w-4"
                  style={isActive ? undefined : { color: ROLE_COLOR[role.id] }}
                  aria-hidden
                />
                {TAB_LABELS[role.id]}
              </button>
            );
          })}
        </div>

        <div className="surface-sheen mt-10 rounded-3xl border border-border bg-card/80 p-6 shadow-raised backdrop-blur-sm transition-shadow duration-300 hover:shadow-elevated sm:p-10">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            {/* left: content */}
            <div key={active} className="animate-fade-in min-w-0">
              <div className="flex items-start gap-4">
                <span
                  className={cn(
                    "grid h-12 w-12 shrink-0 place-items-center rounded-2xl shadow-soft",
                    visual.iconClass,
                  )}
                >
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p
                    className="text-xs font-semibold uppercase tracking-[0.14em]"
                    style={{ color }}
                  >
                    How {TAB_LABELS[active]} use SwapSkill
                  </p>
                  <h3 className="mt-2 text-xl font-bold leading-snug sm:text-2xl">
                    <Headline text={content.headline} accent={content.accent} color={color} />
                  </h3>
                  <span
                    className="mt-4 block h-1 w-10 rounded-full"
                    style={{ backgroundColor: color }}
                  />
                </div>
              </div>

              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {content.points.map(({ text, Icon: PointIcon }) => (
                  <li
                    key={text}
                    className="flex items-center gap-3 rounded-xl border border-border/60 bg-muted/40 px-4 py-3 text-sm transition-colors duration-200 hover:bg-muted"
                  >
                    <span
                      className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-background"
                      style={{ color }}
                    >
                      <PointIcon className="h-4 w-4" aria-hidden />
                    </span>
                    {text}
                  </li>
                ))}
              </ul>
            </div>

            {/* right: ecosystem */}
            <div className="min-w-0">
              <Ecosystem active={active} />
            </div>
          </div>
        </div>

        <p className="mt-8 flex items-center justify-center gap-2 text-center text-sm text-muted-foreground">
          <Sparkles className="h-4 w-4" style={{ color }} aria-hidden />
          <span>
            SwapSkill empowers {TAB_LABELS[active].toLowerCase()} to turn skills into{" "}
            <span style={{ color }}>{content.closing[0]}</span> and{" "}
            <span style={{ color }}>{content.closing[1]}</span>.
          </span>
        </p>
      </div>
    </section>
  );
}
