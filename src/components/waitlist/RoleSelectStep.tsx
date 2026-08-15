import { motion } from "framer-motion";
import { ArrowRight, Building2, GraduationCap, Landmark, Rocket, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { WaitlistRole } from "@/lib/waitlist-config";
import { useWaitlist } from "./waitlist-context";

interface RoleCard {
  id: WaitlistRole;
  label: string;
  description: string;
  Icon: LucideIcon;
}

const ROLE_CARDS: RoleCard[] = [
  {
    id: "student",
    label: "Student",
    description: "Looking to build skills, gain experience and discover opportunities.",
    Icon: GraduationCap,
  },
  {
    id: "startup",
    label: "Startup",
    description: "Looking for skilled people to collaborate with and grow your startup.",
    Icon: Rocket,
  },
  {
    id: "mentor",
    label: "Mentor",
    description: "Looking to guide emerging talent and share your experience.",
    Icon: Users,
  },
  {
    id: "institution",
    label: "Institution / TPO",
    description: "Looking to create better opportunities and industry exposure for students.",
    Icon: Landmark,
  },
  {
    id: "company",
    label: "Company",
    description: "Looking to discover emerging talent and build future opportunities.",
    Icon: Building2,
  },
];

export function RoleSelectStep() {
  const { selectedRole, selectRole, continueFromRole } = useWaitlist();

  return (
    <div>
      <div className="text-center">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          How will you use SwapSkill?
        </h2>
        <p className="mt-2 text-muted-foreground">Choose the option that best describes you.</p>
      </div>

      <div
        role="radiogroup"
        aria-label="Select your role"
        className="mt-8 grid gap-3 sm:grid-cols-2"
      >
        {ROLE_CARDS.map(({ id, label, description, Icon }, index) => {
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
                "flex min-h-11 items-start gap-3 rounded-2xl border bg-card p-4 text-left transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                selected
                  ? "border-primary bg-primary/5 shadow-sm"
                  : "border-border hover:border-foreground/25 hover:shadow-sm",
                index === ROLE_CARDS.length - 1 && "sm:col-span-2",
              )}
            >
              <span
                className={cn(
                  "grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-colors",
                  selected ? "bg-primary text-primary-foreground" : "bg-muted text-foreground",
                )}
              >
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block font-medium">{label}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{description}</span>
              </span>
            </motion.button>
          );
        })}
      </div>

      <Button
        className="mt-8 w-full"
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
