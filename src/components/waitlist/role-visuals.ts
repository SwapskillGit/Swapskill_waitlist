import { Building2, GraduationCap, Landmark, Rocket, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import type { WaitlistRole } from "@/lib/waitlist-config";

export interface RoleVisual {
  id: WaitlistRole;
  label: string;
  description: string;
  Icon: LucideIcon;
  /** token-based colour for the icon container */
  iconClass: string;
}

export const ROLE_VISUALS: RoleVisual[] = [
  {
    id: "student",
    label: "Student",
    description: "Looking to build skills, experience and opportunities.",
    Icon: GraduationCap,
    iconClass: "bg-primary/10 text-primary",
  },
  {
    id: "startup",
    label: "Startup",
    description: "Looking for skilled people to collaborate with.",
    Icon: Rocket,
    iconClass: "bg-accent text-accent-foreground",
  },
  {
    id: "mentor",
    label: "Mentor",
    description: "Looking to guide and support emerging talent.",
    Icon: Users,
    iconClass: "bg-secondary text-secondary-foreground",
  },
  {
    id: "institution",
    label: "Institution / TPO",
    description: "Looking to create better opportunities for students.",
    Icon: Landmark,
    iconClass: "bg-muted text-foreground",
  },
  {
    id: "company",
    label: "Company",
    description: "Looking to discover and engage emerging talent.",
    Icon: Building2,
    iconClass: "bg-primary/10 text-primary",
  },
];

export const getRoleVisual = (role: WaitlistRole): RoleVisual =>
  ROLE_VISUALS.find((r) => r.id === role)!;
