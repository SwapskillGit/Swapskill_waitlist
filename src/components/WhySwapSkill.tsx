import { Link2, Sparkles, Target, Users, Wrench } from "lucide-react";

import { AmbientLayer } from "@/components/background/AmbientLayer";
import { cn } from "@/lib/utils";

const ITEMS = [
  { Icon: Wrench, label: "Skills", accent: "var(--student)" },
  { Icon: Sparkles, label: "Real-world experience", accent: "var(--startup)" },
  { Icon: Users, label: "Collaboration", accent: "var(--mentor)" },
  { Icon: Link2, label: "Connections", accent: "var(--institution)" },
  { Icon: Target, label: "Opportunities", accent: "var(--company)" },
];

/** One cycle = 12s, five phases of 2.4s each. */
const PHASE = 2.4;

function Connector({ accent, delay }: { accent: string; delay: number }) {
  return (
    <span
      aria-hidden
      className="relative hidden h-px min-w-6 flex-1 self-center md:block"
      style={{ ["--accent" as string]: accent }}
    >
      <span className="absolute inset-0 rounded-full bg-[linear-gradient(to_right,transparent,color-mix(in_oklab,var(--accent)_45%,transparent),transparent)]" />
      <span
        className="why-travel absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-[var(--accent)]"
        style={{ animationDelay: `${delay}s` }}
      />
    </span>
  );
}

export function WhySwapSkill() {
  return (
    <section className="relative isolate overflow-hidden border-t border-border py-24">
      <AmbientLayer variant="center" />
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
          Why SwapSkill
        </p>
        <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
          More than a profile. More than a resume.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
          SwapSkill focuses on what you can actually do — not just what you say you can do.
        </p>

        <div className="mt-14 flex flex-col items-stretch gap-4 md:flex-row md:items-center md:gap-0">
          {ITEMS.map(({ Icon, label, accent }, index) => (
            <div key={label} className="contents">
              {index > 0 && (
                <Connector
                  accent={ITEMS[index - 1]?.accent ?? accent}
                  delay={(index - 1) * PHASE}
                />
              )}
              <div
                className={cn(
                  "why-card group relative flex flex-1 flex-col items-center gap-4 rounded-2xl border border-border bg-card px-5 py-8 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-raised md:min-w-[9.5rem]",
                )}
                style={{
                  ["--accent" as string]: accent,
                  animationDelay: `${index * PHASE}s`,
                }}
              >
                <span className="why-card-icon grid h-14 w-14 place-items-center rounded-full bg-muted/60 text-foreground">
                  <Icon className="h-6 w-6" strokeWidth={1.5} aria-hidden />
                </span>
                <span className="text-base font-semibold tracking-tight">{label}</span>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-14 text-lg font-semibold">What you can do matters.</p>
      </div>
    </section>
  );
}
