import { Building2, GraduationCap, Landmark, Rocket, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import logoMark from "@/assets/swapskill-mark.png.asset.json";

/**
 * Decorative orbital visual for the "What is SwapSkill?" section.
 * Two clean concentric arcs, the SwapSkill mark at the centre and the five
 * audience icons placed along the outer orbit. A single connection point
 * travels the orbit; each icon briefly highlights as it passes.
 * Purely decorative — never interactive.
 */

const VB = { w: 620, h: 980 };
const CX = 210;
const CY = 490;
const R_OUTER = 300;
const R_INNER = 210;

/** travelling point sweeps this angular range (degrees, y-down) */
const START = -104;
const END = 96;
const CYCLE = 9; // seconds

const polar = (r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return { x: CX + r * Math.cos(a), y: CY + r * Math.sin(a) };
};

const arcPath = (r: number, from: number, to: number) => {
  const a = polar(r, from);
  const b = polar(r, to);
  const large = Math.abs(to - from) > 180 ? 1 : 0;
  return `M ${a.x} ${a.y} A ${r} ${r} 0 ${large} 1 ${b.x} ${b.y}`;
};

interface OrbitNode {
  Icon: LucideIcon;
  deg: number;
  radius: number;
  color: string;
  size: number;
}

const NODES: OrbitNode[] = [
  { Icon: GraduationCap, deg: -80, radius: R_OUTER, color: "var(--color-student)", size: 56 },
  { Icon: Rocket, deg: -45, radius: R_OUTER, color: "var(--color-startup)", size: 52 },
  { Icon: Users, deg: -8, radius: R_INNER, color: "var(--color-mentor)", size: 52 },
  { Icon: Landmark, deg: 30, radius: R_INNER, color: "var(--color-institution)", size: 52 },
  { Icon: Building2, deg: 68, radius: R_OUTER, color: "var(--color-company)", size: 56 },
];

const timeAt = (deg: number) => ((deg - START) / (END - START)) * CYCLE;

export function AboutOrbit() {
  const travelPath = arcPath(R_OUTER, START, END);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute left-0 top-1/2 -z-10 hidden h-[980px] w-[620px] -translate-x-[20%] -translate-y-1/2 lg:block"
    >
      <svg viewBox={`0 0 ${VB.w} ${VB.h}`} fill="none" className="h-full w-full">
        <defs>
          <linearGradient id="about-orbit-outer" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--color-student)" stopOpacity="0.45" />
            <stop offset="100%" stopColor="var(--color-company)" stopOpacity="0.35" />
          </linearGradient>
          <radialGradient id="about-orbit-glow" cx="50%" cy="50%">
            <stop offset="0%" stopColor="var(--color-student)" stopOpacity="0.14" />
            <stop offset="100%" stopColor="var(--color-student)" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx={CX} cy={CY} r={R_INNER + 40} fill="url(#about-orbit-glow)" />
        <circle
          cx={CX}
          cy={CY}
          r={R_OUTER}
          stroke="url(#about-orbit-outer)"
          strokeWidth="1"
          fill="none"
        />
        <circle
          cx={CX}
          cy={CY}
          r={R_INNER}
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="2 7"
          className="text-foreground/20"
          fill="none"
        />

        <circle r="5" fill="var(--color-student)" opacity="0.9">
          <animateMotion dur={`${CYCLE}s`} repeatCount="indefinite" path={travelPath} />
        </circle>
      </svg>

      {/* centre mark */}
      <span
        className="absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-border/70 bg-card/80 shadow-soft backdrop-blur-sm"
        style={{
          left: `${(CX / VB.w) * 100}%`,
          top: `${(CY / VB.h) * 100}%`,
          width: 116,
          height: 116,
        }}
      >
        <img src={logoMark.url} alt="" className="h-10 w-10 opacity-80" />
      </span>

      {NODES.map((n, i) => {
        const p = polar(n.radius, n.deg);
        return (
          <span
            key={i}
            className="node-highlight-ring absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-border/60 bg-card"
            style={{
              left: `${(p.x / VB.w) * 100}%`,
              top: `${(p.y / VB.h) * 100}%`,
              width: n.size,
              height: n.size,
              color: n.color,
              animationDelay: `${timeAt(n.deg)}s`,
            }}
          >
            <n.Icon
              strokeWidth={1.8}
              className="node-highlight-scale"
              style={{
                width: n.size * 0.42,
                height: n.size * 0.42,
                animationDelay: `${timeAt(n.deg)}s`,
              }}
            />
          </span>
        );
      })}
    </div>
  );
}
