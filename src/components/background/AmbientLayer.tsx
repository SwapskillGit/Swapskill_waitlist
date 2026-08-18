import { cn } from "@/lib/utils";

type Variant = "left" | "right" | "split" | "center";

/**
 * Decorative section atmosphere: soft radial light plus faint network
 * geometry parked in the empty side space. Never interactive.
 */
export function AmbientLayer({
  variant = "left",
  className,
}: {
  variant?: Variant;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}
    >
      {(variant === "left" || variant === "split") && (
        <>
          <div className="absolute -left-32 top-1/4 h-80 w-80 rounded-full bg-student/[0.12] blur-3xl" />
          <svg
            viewBox="0 0 200 400"
            className="drift-y absolute left-0 top-[10%] hidden h-[80%] w-[13vw] min-w-[170px] text-foreground md:block"
            fill="none"
          >
            <g className="opacity-[0.28]" stroke="currentColor" strokeWidth="1">
              <path d="M28 40 C 110 90, 60 180, 130 230" />
              <path d="M130 230 C 180 280, 90 320, 44 360" />
            </g>
            <g fill="currentColor">
              <circle cx="28" cy="40" r="4" className="node-pulse opacity-40" />
              <circle
                cx="130"
                cy="230"
                r="5"
                className="node-pulse opacity-40"
                style={{ animationDelay: "-5s" }}
              />
              <circle
                cx="44"
                cy="360"
                r="3"
                className="node-pulse opacity-40"
                style={{ animationDelay: "-10s" }}
              />
            </g>
          </svg>
        </>
      )}

      {(variant === "right" || variant === "split") && (
        <>
          <div className="absolute -right-32 bottom-1/4 h-80 w-80 rounded-full bg-company/[0.12] blur-3xl" />
          <svg
            viewBox="0 0 200 400"
            className="drift-x absolute right-0 top-[14%] hidden h-[76%] w-[13vw] min-w-[170px] text-foreground md:block"
            fill="none"
            style={{ animationDelay: "-6s" }}
          >
            <g className="opacity-[0.28]" stroke="currentColor" strokeWidth="1">
              <path d="M170 50 C 90 110, 150 190, 70 250" />
              <path d="M70 250 C 20 300, 120 330, 160 370" />
            </g>
            <g fill="currentColor">
              <circle
                cx="170"
                cy="50"
                r="4"
                className="node-pulse opacity-40"
                style={{ animationDelay: "-2s" }}
              />
              <circle
                cx="70"
                cy="250"
                r="5"
                className="node-pulse opacity-40"
                style={{ animationDelay: "-7s" }}
              />
              <circle
                cx="160"
                cy="370"
                r="3"
                className="node-pulse opacity-40"
                style={{ animationDelay: "-12s" }}
              />
            </g>
          </svg>
        </>
      )}

      {variant === "center" && (
        <div className="absolute inset-x-0 top-0 h-[60%] bg-[radial-gradient(55%_80%_at_50%_0%,color-mix(in_oklab,var(--color-institution)_7%,transparent),transparent_70%)]" />
      )}

      {/* faint grid texture in the perimeter */}
      <div className="ambient-grid absolute inset-0 opacity-[0.7]" />
    </div>
  );
}
