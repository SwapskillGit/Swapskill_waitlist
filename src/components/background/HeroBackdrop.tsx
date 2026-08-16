/**
 * Purely decorative hero atmosphere: brand wordmark, abstract skill network
 * and floating micro-labels. Sits behind hero content, never interactive.
 * All motion is transform/opacity only and disabled under reduced motion.
 */

const LEFT_LABELS = [
  { text: "SKILLS", top: "18%", left: "4%", delay: "0s", size: "text-[11px]" },
  { text: "LEARN", top: "52%", left: "8%", delay: "-6s", size: "text-[10px]" },
  { text: "EXPERIENCE", top: "76%", left: "3%", delay: "-11s", size: "text-[10px]" },
];

const RIGHT_LABELS = [
  { text: "COLLABORATE", top: "22%", right: "4%", delay: "-3s", size: "text-[11px]" },
  { text: "CREATE", top: "58%", right: "9%", delay: "-9s", size: "text-[10px]" },
  { text: "OPPORTUNITY", top: "80%", right: "3%", delay: "-14s", size: "text-[10px]" },
];

function NetworkSvg({ mirrored = false }: { mirrored?: boolean }) {
  const gid = mirrored ? "ss-net-r" : "ss-net-l";
  return (
    <svg
      viewBox="0 0 220 420"
      fill="none"
      aria-hidden
      className="h-full w-full text-foreground"
      style={mirrored ? { transform: "scaleX(-1)" } : undefined}
    >
      <defs>
        {/* skills -> connection -> opportunity: line fades along the path */}
        <linearGradient id={`${gid}-line`} x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="var(--color-student)" stopOpacity="0.42" />
          <stop offset="55%" stopColor="currentColor" stopOpacity="0.22" />
          <stop offset="100%" stopColor="var(--color-company)" stopOpacity="0.4" />
        </linearGradient>
        <radialGradient id={`${gid}-halo`}>
          <stop offset="0%" stopColor="var(--color-student)" stopOpacity="0.2" />
          <stop offset="100%" stopColor="var(--color-student)" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* depth layer — far, thinner and softer */}
      <g
        className="opacity-[0.18]"
        stroke="currentColor"
        strokeWidth="0.6"
        strokeLinecap="round"
        transform="translate(18 26) scale(0.86)"
      >
        <path d="M36 66 C 120 88, 168 132, 152 190" />
        <path d="M62 196 C 30 250, 60 300, 128 316" />
      </g>

      {/* soft node halos for 3D depth */}
      <g>
        <circle cx="62" cy="196" r="34" fill={`url(#${gid}-halo)`} />
        <circle cx="152" cy="190" r="28" fill={`url(#${gid}-halo)`} />
      </g>

      {/* primary connection lines */}
      <g
        stroke={`url(#${gid}-line)`}
        strokeWidth="1.1"
        strokeLinecap="round"
        className="opacity-90"
      >
        <path d="M36 66 C 96 96, 108 150, 62 196" />
        <path d="M62 196 C 20 244, 52 300, 128 316" />
        <path d="M36 66 C 130 74, 176 128, 152 190" />
        <path d="M152 190 C 118 230, 132 288, 128 316" />
        <path d="M152 190 C 196 226, 200 300, 168 366" />
        <path d="M62 196 C 104 186, 128 188, 152 190" strokeDasharray="2 7" className="opacity-70" />
      </g>

      {/* nodes — hollow rings for the anchors, solid dots for relays */}
      <g>
        <circle
          cx="36"
          cy="66"
          r="4.5"
          fill="var(--color-background)"
          stroke="var(--color-student)"
          strokeWidth="1.4"
          className="node-pulse opacity-60"
        />
        <circle
          cx="62"
          cy="196"
          r="6.5"
          fill="var(--color-background)"
          stroke="var(--color-student)"
          strokeWidth="1.5"
          className="node-pulse opacity-55"
          style={{ animationDelay: "-3s" }}
        />
        <circle
          cx="152"
          cy="190"
          r="5.5"
          fill="var(--color-background)"
          stroke="currentColor"
          strokeWidth="1.2"
          className="node-pulse opacity-40"
          style={{ animationDelay: "-6s" }}
        />
        <circle
          cx="128"
          cy="316"
          r="4.5"
          fill="var(--color-background)"
          stroke="var(--color-company)"
          strokeWidth="1.4"
          className="node-pulse opacity-55"
          style={{ animationDelay: "-9s" }}
        />
        <circle
          cx="168"
          cy="366"
          r="3.5"
          fill="var(--color-company)"
          className="node-pulse opacity-45"
          style={{ animationDelay: "-12s" }}
        />
      </g>
      <g fill="currentColor">
        <circle cx="100" cy="120" r="1.6" className="opacity-40" />
        <circle cx="188" cy="260" r="1.6" className="opacity-35" />
        <circle cx="24" cy="292" r="1.6" className="opacity-35" />
      </g>
    </svg>
  );
}

export function HeroBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Layer 1 — ambient light */}
      <div className="absolute inset-x-0 top-0 h-[460px] bg-[radial-gradient(60%_100%_at_50%_0%,color-mix(in_oklab,var(--color-student)_12%,transparent),transparent_70%)]" />
      <div className="float-slow absolute -left-24 top-24 h-72 w-72 rounded-full bg-student/[0.16] blur-3xl" />
      <div className="float-slower absolute -right-20 top-44 h-80 w-80 rounded-full bg-company/[0.16] blur-3xl" />

      {/* Layer 2 — embedded brand wordmark */}
      <span className="drift-x absolute left-1/2 top-[66%] hidden -translate-x-1/2 select-none whitespace-nowrap text-[22vw] font-bold leading-none tracking-tighter text-foreground/[0.04] md:block">
        SWAPSKILL
      </span>
      <span className="drift-y absolute -left-16 top-[6%] hidden select-none text-[18rem] font-bold leading-none tracking-tighter text-foreground/[0.045] md:block">
        S
      </span>

      {/* Layer 2b — glass discs */}
      <div className="drift-y absolute left-[6%] top-[30%] hidden h-40 w-40 rounded-full border border-border/60 bg-card/30 backdrop-blur-sm md:block" />
      <div
        className="drift-x absolute right-[7%] top-[16%] hidden h-28 w-28 rounded-full border border-border/60 bg-card/30 backdrop-blur-sm md:block"
        style={{ animationDelay: "-7s" }}
      />
      <div
        className="drift-y absolute right-[12%] bottom-[12%] hidden h-20 w-20 rotate-12 rounded-3xl border border-border/60 bg-card/25 backdrop-blur-sm md:block"
        style={{ animationDelay: "-11s" }}
      />

      {/* Layer 2c — skill network, side space only */}
      <div className="drift-y absolute left-0 top-[8%] hidden h-[80%] w-[15vw] min-w-[190px] md:block">
        <NetworkSvg />
      </div>
      <div
        className="drift-x absolute right-0 top-[12%] hidden h-[78%] w-[15vw] min-w-[190px] md:block"
        style={{ animationDelay: "-8s" }}
      >
        <NetworkSvg mirrored />
      </div>

      {/* Layer 2d — floating micro labels */}
      {LEFT_LABELS.map((l) => (
        <span
          key={l.text}
          className={`drift-y absolute hidden select-none font-semibold uppercase tracking-[0.28em] text-foreground/[0.26] md:block ${l.size}`}
          style={{ top: l.top, left: l.left, animationDelay: l.delay }}
        >
          {l.text}
        </span>
      ))}
      {RIGHT_LABELS.map((l) => (
        <span
          key={l.text}
          className={`drift-x absolute hidden select-none font-semibold uppercase tracking-[0.28em] text-foreground/[0.26] md:block ${l.size}`}
          style={{ top: l.top, right: l.right, animationDelay: l.delay }}
        >
          {l.text}
        </span>
      ))}

      {/* Fade into next section */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />
    </div>
  );
}
