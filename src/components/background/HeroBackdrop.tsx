import { Building2, GraduationCap, Landmark, Rocket, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

/**
 * Decorative hero composition: two clean connecting arcs with the five
 * audience nodes sitting on them. A single connection point travels each
 * path; nodes briefly highlight as it passes. Purely decorative.
 */

const LEFT_PATH =
  "M105 78 C 60 160, 62 250, 88 328 C 118 420, 150 460, 183 517 C 215 565, 245 604, 285 645";
const RIGHT_PATH =
  "M150 20 C 175 60, 185 80, 190 110 C 200 180, 205 260, 215 340 C 228 470, 190 570, 118 660";

const CYCLE = 9; // seconds

interface Node {
  Icon: LucideIcon;
  /** position in the 300x700 viewBox */
  x: number;
  y: number;
  color: string;
  /** seconds into the cycle when the travelling point reaches this node */
  at: number;
  size: number;
}

const LEFT_NODES: Node[] = [
  { Icon: GraduationCap, x: 105, y: 78, color: "var(--color-student)", at: 0.5, size: 60 },
  { Icon: Rocket, x: 88, y: 328, color: "var(--color-startup)", at: 3.6, size: 56 },
  { Icon: Users, x: 183, y: 517, color: "var(--color-mentor)", at: 6.4, size: 52 },
];

const RIGHT_NODES: Node[] = [
  { Icon: Building2, x: 190, y: 110, color: "var(--color-company)", at: 1.3, size: 56 },
  { Icon: Landmark, x: 215, y: 340, color: "var(--color-institution)", at: 4.2, size: 60 },
];

function Arc({ path, nodes }: { path: string; nodes: Node[] }) {
  return (
    <div className="relative h-full w-full">
      <svg viewBox="0 0 300 700" fill="none" aria-hidden className="h-full w-full">
        <path
          d={path}
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          className="text-foreground/20"
        />
        <circle r="3.5" className="fill-foreground/45">
          <animateMotion dur={`${CYCLE}s`} repeatCount="indefinite" path={path} />
        </circle>
      </svg>

      {nodes.map(({ Icon, x, y, color, at, size }, i) => (
        <span
          key={i}
          className="node-ping absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-border/70 bg-background"
          style={{
            left: `${(x / 300) * 100}%`,
            top: `${(y / 700) * 100}%`,
            width: size,
            height: size,
            color,
            animationDelay: `${at}s`,
          }}
          aria-hidden
        >
          <Icon strokeWidth={1.6} style={{ width: size * 0.42, height: size * 0.42 }} />
        </span>
      ))}
    </div>
  );
}

export function HeroBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* soft ambient wash */}
      <div className="absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(60%_100%_at_50%_0%,color-mix(in_oklab,var(--color-student)_8%,transparent),transparent_72%)]" />

      <div className="absolute left-[3%] top-[10%] hidden h-[78%] w-[17vw] min-w-[210px] max-w-[300px] lg:block">
        <Arc path={LEFT_PATH} nodes={LEFT_NODES} />
      </div>
      <div className="absolute right-[3%] top-[8%] hidden h-[78%] w-[17vw] min-w-[210px] max-w-[300px] lg:block">
        <Arc path={RIGHT_PATH} nodes={RIGHT_NODES} />
      </div>

      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background" />
    </div>
  );
}
