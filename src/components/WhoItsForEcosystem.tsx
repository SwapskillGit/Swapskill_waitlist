import { ArrowRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import logoMark from "@/assets/swapskill-mark.png.asset.json";
import { getRoleVisual } from "@/components/waitlist/role-visuals";
import type { WaitlistRole } from "@/lib/waitlist-config";
import { cn } from "@/lib/utils";

export interface AudienceItem {
  id: WaitlistRole;
  title: string;
  body: string;
  cta: string;
}

interface Props {
  items: AudienceItem[];
  onSelect: (role: WaitlistRole) => void;
}

const CX = 550;
const CY = 500;
const R = 300;
const H = 940;

/** angle in degrees, svg coords (y down) */
const ROLE_GEOMETRY: Record<WaitlistRole, { angle: number; color: string; card: string }> = {
  student: {
    angle: -90,
    color: "var(--student)",
    card: "left-1/2 -top-8 -translate-x-1/2",
  },
  startup: {
    angle: -168,
    color: "var(--startup)",
    card: "left-0 top-[24%]",
  },
  company: {
    angle: -12,
    color: "var(--company)",
    card: "right-0 top-[24%]",
  },
  institution: {
    angle: 128,
    color: "var(--institution)",
    card: "left-[6%] bottom-0",
  },
  mentor: {
    angle: 52,
    color: "var(--mentor)",
    card: "right-[6%] bottom-0",
  },
};

const point = (angle: number, radius: number) => {
  const rad = (angle * Math.PI) / 180;
  return { x: CX + radius * Math.cos(rad), y: CY + radius * Math.sin(rad) };
};

const arcPath = (angle: number, spread: number) => {
  const a = point(angle - spread, R);
  const b = point(angle + spread, R);
  return `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} A ${R} ${R} 0 0 1 ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
};

function RoleCard({
  item,
  onSelect,
  className,
}: {
  item: AudienceItem;
  onSelect: (role: WaitlistRole) => void;
  className?: string;
}) {
  const visual = getRoleVisual(item.id);
  const Icon: LucideIcon = visual.Icon;
  const color = ROLE_GEOMETRY[item.id].color;

  return (
    <div
      className={cn(
        "group rounded-2xl border border-border/70 bg-card p-6 shadow-soft backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated",
        className,
      )}
    >
      <div className="flex items-start gap-4">
        <span
          className={cn(
            "grid h-12 w-12 shrink-0 place-items-center rounded-full transition-transform duration-300 group-hover:scale-105",
            visual.iconClass,
          )}
          aria-hidden
        >
          <Icon className="h-6 w-6" />
        </span>
        <div className="min-w-0">
          <h3 className="text-lg font-bold tracking-tight">{item.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
          <button
            type="button"
            onClick={() => onSelect(item.id)}
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold transition-transform duration-300 hover:gap-3"
            style={{ color }}
          >
            {item.cta}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}

function Hub() {
  return (
    <div
      className="pointer-events-none absolute left-1/2 z-0 -translate-x-1/2 -translate-y-1/2 text-center"
      style={{ top: `${(CY / H) * 100}%` }}
    >
      <div className="grid h-[300px] w-[300px] place-items-center rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--student)_9%,transparent),transparent_70%)]">
        <div>
          <img
            src={logoMark.url}
            alt="SwapSkill Mark"
            aria-hidden
            className="mx-auto h-16 w-16 object-contain drop-shadow-sm"
            width={64}
            height={64}
          />
          <p className="mt-2 text-2xl font-bold tracking-tight">SwapSkill</p>
          <p className="mt-3 text-sm font-semibold leading-6 text-muted-foreground">
            One Ecosystem
            <br />
            Limitless Opportunities
          </p>
        </div>
      </div>
    </div>
  );
}

export function WhoItsForEcosystem({ items, onSelect }: Props) {
  const ordered = ["student", "startup", "company", "institution", "mentor"] as const;

  return (
    <>
      {/* Desktop: circular ecosystem */}
      <div className="relative mx-auto mt-12 hidden aspect-[1100/940] w-full max-w-[1100px] lg:block">
        <svg
          viewBox="0 0 1100 940"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden
        >
          <circle
            cx={CX}
            cy={CY}
            r={R}
            fill="none"
            stroke="var(--border)"
            strokeWidth={1}
            opacity={0.7}
          />
          <circle
            cx={CX}
            cy={CY}
            r={R - 60}
            fill="none"
            stroke="var(--border)"
            strokeWidth={1}
            strokeDasharray="2 10"
            opacity={0.5}
          />
          {ordered.map((role) => {
            const { angle, color } = ROLE_GEOMETRY[role];
            const dot = point(angle, R);
            return (
              <g key={role}>
                <path
                  d={arcPath(angle, 26)}
                  fill="none"
                  stroke={color}
                  strokeWidth={1.6}
                  strokeLinecap="round"
                  opacity={0.5}
                />
                <circle cx={dot.x} cy={dot.y} r={9} fill={color} opacity={0.14} />
                <circle cx={dot.x} cy={dot.y} r={4.5} fill={color} />
              </g>
            );
          })}
          {/* travelling glow */}
          <circle r={5} fill="var(--student)" opacity={0.75}>
            <animateMotion
              dur="26s"
              repeatCount="indefinite"
              path={`M ${CX + R} ${CY} A ${R} ${R} 0 1 1 ${CX - R} ${CY} A ${R} ${R} 0 1 1 ${CX + R} ${CY}`}
            />
          </circle>
        </svg>

        <Hub />

        {ordered.map((role) => {
          const item = items.find((i) => i.id === role);
          if (!item) return null;
          return (
            <RoleCard
              key={role}
              item={item}
              onSelect={onSelect}
              className={cn("absolute z-10 w-[330px]", ROLE_GEOMETRY[role].card)}
            />
          );
        })}
      </div>

      {/* Mobile / tablet: stacked cards */}
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:hidden">
        {ordered.map((role) => {
          const item = items.find((i) => i.id === role);
          if (!item) return null;
          return <RoleCard key={role} item={item} onSelect={onSelect} />;
        })}
      </div>
    </>
  );
}
