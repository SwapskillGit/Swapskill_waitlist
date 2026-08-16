import { Building2, GraduationCap, Landmark, Rocket, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

/**
 * Decorative hero composition: two clean connecting arcs with the five
 * audience nodes and their short labels. A single connection point travels
 * each path; nodes briefly highlight as it passes. Purely decorative.
 */

const LEFT_PATH =
  "M105 78 C 60 160, 62 250, 88 328 C 118 420, 150 460, 183 517 C 215 565, 245 604, 285 645";
const RIGHT_PATH =
  "M150 20 C 175 60, 185 80, 190 110 C 200 180, 205 260, 215 340 C 228 470, 190 570, 118 660";

const CYCLE = 9; // seconds

interface Node {
  Icon: LucideIcon;
  /** node centre in the 300x700 viewBox */
  x: number;
  y: number;
  /** small path marker under the node */
  mx: number;
  my: number;
  color: string;
  /** seconds into the cycle when the travelling point reaches this node */
  at: number;
  size: number;
  title: string;
  lines: string[];
}

const LEFT_NODES: Node[] = [
  {
    Icon: GraduationCap,
    x: 105,
    y: 78,
    mx: 82,
    my: 132,
    color: "var(--color-student)",
    at: 0.5,
    size: 62,
    title: "STUDENTS",
    lines: ["Gain real work", "experience, proof", "and a stronger future."],
  },
  {
    Icon: Rocket,
    x: 88,
    y: 328,
    mx: 92,
    my: 382,
    color: "var(--color-startup)",
    at: 3.6,
    size: 58,
    title: "STARTUPS",
    lines: ["Build with", "talented students."],
  },
  {
    Icon: Users,
    x: 183,
    y: 517,
    mx: 200,
    my: 561,
    color: "var(--color-mentor)",
    at: 6.4,
    size: 56,
    title: "MENTORS",
    lines: ["Guiding paths.", "Inspiring growth.", "Creating impact."],
  },
];

const RIGHT_NODES: Node[] = [
  {
    Icon: Building2,
    x: 190,
    y: 110,
    mx: 202,
    my: 168,
    color: "var(--color-institution)",
    at: 1.3,
    size: 58,
    title: "COMPANIES",
    lines: ["Discover talent.", "Collaborate.", "Drive innovation."],
  },
  {
    Icon: Landmark,
    x: 215,
    y: 340,
    mx: 221,
    my: 400,
    color: "var(--color-student)",
    at: 4.2,
    size: 62,
    title: "INSTITUTIONS / TPOs",
    lines: ["Empower students.", "Enhance employability.", "Build strong connections."],
  },
];

function Arc({ path, nodes }: { path: string; nodes: Node[] }) {
  return (
    <div className="relative h-full w-full">
      <svg viewBox="0 0 300 700" fill="none" aria-hidden className="h-full w-full overflow-visible">
        <path
          d={path}
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          className="text-foreground/25"
        />
        {nodes.map((n, i) => (
          <circle key={i} cx={n.mx} cy={n.my} r="4" fill={n.color} />
        ))}
        <circle r="3.5" className="fill-foreground/40">
          <animateMotion dur={`${CYCLE}s`} repeatCount="indefinite" path={path} />
        </circle>
      </svg>

      {nodes.map((n, i) => (
        <div
          key={i}
          className="absolute flex -translate-y-1/2 items-start gap-4"
          style={{ left: `${(n.x / 300) * 100}%`, top: `${(n.y / 700) * 100}%` }}
          aria-hidden
        >
          <span
            className="node-highlight-ring grid shrink-0 -translate-x-1/2 place-items-center rounded-full bg-background"
            style={{
              width: n.size,
              height: n.size,
              color: n.color,
              animationDelay: `${n.at}s`,
              marginLeft: 0,
            }}
          >
            <n.Icon
              strokeWidth={1.7}
              className="node-highlight-scale"
              style={{ width: n.size * 0.42, height: n.size * 0.42, animationDelay: `${n.at}s` }}
            />
          </span>
          <div className="-ml-[calc(var(--node-half))] whitespace-nowrap pt-1" style={{ ["--node-half" as string]: `${n.size / 2}px` }}>
            <p
              className="text-[13px] font-bold tracking-[0.08em]"
              style={{ color: n.color }}
            >
              {n.title}
            </p>
            <div className="mt-1.5 space-y-0.5 text-[13px] leading-[1.35] text-muted-foreground">
              {n.lines.map((l) => (
                <p key={l}>{l}</p>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function HeroBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* soft ambient wash */}
      <div className="absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(60%_100%_at_50%_0%,color-mix(in_oklab,var(--color-student)_8%,transparent),transparent_72%)]" />

      <div className="absolute left-[4%] top-[10%] hidden h-[78%] w-[210px] xl:block">
        <Arc path={LEFT_PATH} nodes={LEFT_NODES} />
      </div>
      <div className="absolute right-[16%] top-[8%] hidden h-[78%] w-[210px] xl:block">
        <Arc path={RIGHT_PATH} nodes={RIGHT_NODES} />
      </div>

      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background" />
    </div>
  );
}
