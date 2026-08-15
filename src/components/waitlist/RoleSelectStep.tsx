import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ROLE_VISUALS } from "./role-visuals";
import { useWaitlist } from "./waitlist-context";

export function RoleSelectStep() {
  const { selectedRole, selectRole, continueFromRole } = useWaitlist();

  return (
    <div>
      <div className="text-center">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-[1.75rem]">
          How will you use SwapSkill?
        </h2>
        <p className="mt-2 text-muted-foreground">Choose the option that best describes you.</p>
      </div>

      <div
        role="radiogroup"
        aria-label="Select your role"
        className="mt-8 grid gap-4 sm:grid-cols-2"
      >
        {ROLE_VISUALS.map(({ id, label, description, Icon, iconClass }, index) => {
          const selected = selectedRole === id;
          return (
            <motion.button
              key={id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => selectRole(id)}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, delay: index * 0.03 }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.99 }}
              className={cn(
                "flex min-h-[104px] items-start gap-4 rounded-2xl border bg-card p-5 text-left transition-all",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                selected
                  ? "border-primary bg-primary/[0.04] shadow-sm ring-1 ring-primary/30"
                  : "border-border hover:border-foreground/20 hover:shadow-md",
                index === ROLE_VISUALS.length - 1 && "sm:col-span-2",
              )}
            >
              <span
                className={cn(
                  "grid h-11 w-11 shrink-0 place-items-center rounded-xl transition-colors",
                  selected ? "bg-primary text-primary-foreground" : iconClass,
                )}
              >
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block text-base font-semibold tracking-tight">{label}</span>
                <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                  {description}
                </span>
              </span>
            </motion.button>
          );
        })}
      </div>

      <Button
        className="mt-8 h-12 w-full rounded-xl text-base"
        size="lg"
        disabled={!selectedRole}
        onClick={continueFromRole}
      >
        Continue
        <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
      </Button>
    </div>
  );
}
