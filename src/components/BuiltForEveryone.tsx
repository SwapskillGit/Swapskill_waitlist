import { useState } from "react";
import { Check } from "lucide-react";

import { ROLE_VISUALS } from "@/components/waitlist/role-visuals";
import type { WaitlistRole } from "@/lib/waitlist-config";
import { cn } from "@/lib/utils";

const TAB_LABELS: Record<WaitlistRole, string> = {
  student: "Students",
  startup: "Startups",
  mentor: "Mentors",
  institution: "Institutions / TPOs",
  company: "Companies",
};

const ROLE_CONTENT: Record<WaitlistRole, { headline: string; points: string[] }> = {
  student: {
    headline:
      "Learn, collaborate and gain real-world experience by applying your skills to meaningful opportunities.",
    points: [
      "Earn a verified Proof of Work certificate",
      "Build real-world experience",
      "Work on meaningful projects",
      "Showcase your skills",
      "Connect with startups and companies",
      "Learn from mentors",
      "Build a stronger professional profile",
    ],
  },
  startup: {
    headline:
      "Find skilled students and emerging talent to collaborate on projects, solve problems and build your team.",
    points: [
      "Find emerging talent",
      "Post skill-based requirements",
      "Collaborate with students",
      "Reduce early-stage hiring friction",
      "Discover potential long-term talent",
    ],
  },
  mentor: {
    headline:
      "Share your experience, guide emerging talent and contribute to meaningful skill development.",
    points: [
      "Guide students",
      "Share professional knowledge",
      "Support projects",
      "Build meaningful professional connections",
    ],
  },
  institution: {
    headline:
      "Help students build industry-ready skills, gain practical exposure and connect with opportunities beyond the classroom.",
    points: [
      "Encourage practical skill development",
      "Improve student industry exposure",
      "Connect students with startups and companies",
      "Track participation and engagement",
    ],
  },
  company: {
    headline:
      "Discover emerging talent, collaborate with skilled individuals and build stronger future talent pipelines.",
    points: [
      "Discover emerging talent",
      "Identify skill-based candidates",
      "Collaborate before hiring",
      "Build future talent pipelines",
    ],
  },
};

export function BuiltForEveryone() {
  const [active, setActive] = useState<WaitlistRole>("student");
  const visual = ROLE_VISUALS.find((r) => r.id === active)!;
  const content = ROLE_CONTENT[active];
  const { Icon } = visual;

  return (
    <section id="built-for-everyone" className="border-t border-border bg-gradient-to-b from-muted/50 via-muted/25 to-background py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2 className="text-center text-3xl font-bold tracking-tight sm:text-5xl">
          Built differently for everyone.
        </h2>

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
                    ? "border-foreground bg-foreground text-background shadow-raised"
                    : "border-border bg-card text-foreground shadow-soft hover:bg-accent hover:shadow-raised",
                )}
              >
                <RoleIcon className="h-4 w-4" aria-hidden />
                {TAB_LABELS[role.id]}
              </button>
            );
          })}
        </div>

        <div className="surface-sheen mt-10 rounded-3xl border border-border bg-card p-6 shadow-raised transition-shadow duration-300 hover:shadow-elevated sm:p-10">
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
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                How {TAB_LABELS[active]} use SwapSkill
              </p>
              <h3 className="mt-2 text-xl font-bold leading-snug sm:text-2xl">
                {content.headline}
              </h3>
            </div>
          </div>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {content.points.map((point) => (
              <li
                key={point}
                className="flex items-center gap-3 rounded-xl bg-muted/60 px-4 py-3.5 text-sm transition-colors duration-200 hover:bg-muted sm:text-base"
              >
                <Check className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
