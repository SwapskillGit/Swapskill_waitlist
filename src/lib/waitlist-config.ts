/**
 * Single source of truth for the SwapSkill waitlist.
 *
 * Every field declared here is rendered by the form AND persisted to the
 * `waitlist_submissions` table (core columns + `role_details` JSONB).
 * Adding a field here is enough for it to be collected and stored.
 */

import { STATES, STATE_CITIES } from "./india-locations";
import { COLLEGES, COURSES, SKILLS } from "./waitlist-options";

export type WaitlistRole = "student" | "startup" | "mentor" | "institution" | "company";

export type FieldType =
  | "text"
  | "email"
  | "tel"
  | "textarea"
  | "select"
  | "multiselect"
  | "number"
  /** free text input with a dropdown of suggestions (type or choose) */
  | "combobox";

export interface FieldConfig {
  /** key used in role_details JSONB */
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  placeholder?: string;
  options?: string[];
  /** helper text under the label */
  help?: string;
  /** field name this one depends on (e.g. city depends on state) */
  dependsOn?: string;
  /** options keyed by the value of `dependsOn` */
  optionsBy?: Record<string, string[]>;
  /** multiselect: let users add their own values */
  allowCustom?: boolean;
  /** render across both grid columns */
  full?: boolean;
}

export interface RoleConfig {
  id: WaitlistRole;
  label: string;
  description: string;
  fields: FieldConfig[];
}

export const ROLES: RoleConfig[] = [
  {
    id: "student",
    label: "Student",
    description: "Learn, swap skills and get discovered by startups.",
    fields: [
      {
        name: "college",
        label: "College / University",
        type: "combobox",
        required: true,
        placeholder: "Type or choose your college",
        options: COLLEGES,
      },
      {
        name: "course",
        label: "Course",
        type: "combobox",
        required: true,
        placeholder: "Type or choose your course",
        options: COURSES,
      },
      {
        name: "graduation_year",
        label: "Graduation year",
        type: "select",
        required: true,
        options: ["2026", "2027", "2028", "2029", "2030", "2031"],
      },
      {
        name: "skills",
        full: true,
        label: "Skills you have",
        type: "multiselect",
        required: true,
        allowCustom: true,
        help: "Choose from the list or type your own and press Add.",
        options: SKILLS,
      },
    ],
  },
  {
    id: "startup",
    label: "Startup",
    description: "Find student talent and collaborators early.",
    fields: [
      {
        name: "startup_name",
        label: "Startup name",
        type: "text",
        required: true,
        placeholder: "e.g. Acme Labs",
      },
      {
        name: "startup_stage",
        label: "Stage",
        type: "select",
        required: true,
        options: ["Idea", "Pre-seed", "Seed", "Series A", "Growth", "Bootstrapped"],
      },
      {
        name: "roles_needed",
        full: true,
        label: "Roles you want to fill",
        type: "multiselect",
        required: true,
        options: [
          "Engineering",
          "Design",
          "Product",
          "Marketing",
          "Sales",
          "Operations",
          "Content",
          "Finance",
        ],
      },
      {
        name: "website_or_linkedin",
        label: "Website / LinkedIn",
        type: "text",
        placeholder: "e.g. acmelabs.com",
      },
      {
        name: "startup_description",
        label: "Tell us about your startup",
        type: "textarea",
        full: true,
        placeholder:
          "What does your startup do? What problem are you solving \u2014 and if you've restarted before, what changed this time?",
      },
    ],
  },
  {
    id: "mentor",
    label: "Mentor",
    description: "Guide students and early founders.",
    fields: [
      {
        name: "areas_of_expertise",
        full: true,
        label: "Areas of expertise",
        type: "multiselect",
        required: true,
        options: [
          "Engineering",
          "Product",
          "Design",
          "Data / AI",
          "Marketing",
          "Sales",
          "Fundraising",
          "Career Guidance",
        ],
      },
      { name: "years_of_experience", label: "Years of experience", type: "number", required: true },
      {
        name: "current_role",
        label: "Current role",
        type: "text",
        required: true,
        placeholder: "e.g. Senior PM at Acme",
      },
      {
        name: "linkedin_profile",
        label: "LinkedIn profile",
        type: "text",
        placeholder: "linkedin.com/in/you",
      },
      {
        name: "company_or_firm",
        label: "Company / Firm (optional)",
        type: "text",
        placeholder: "e.g. Acme Corp",
      },
    ],
  },
  {
    id: "institution",
    label: "Institution / TPO",
    description: "Bring SwapSkill to your campus.",
    fields: [
      {
        name: "institution_name",
        label: "Institution name",
        type: "text",
        required: true,
        placeholder: "e.g. XYZ College of Engineering",
      },
      {
        name: "institution_role",
        label: "Your role (TPO / Faculty)",
        type: "select",
        required: true,
        options: ["TPO", "Faculty", "Head of Department", "Administration", "Other"],
      },
      {
        name: "number_of_students",
        label: "Number of students",
        type: "select",
        required: true,
        options: [
          "Under 500",
          "500-1,000",
          "1,000-2,500",
          "2,500-5,000",
          "5,000-10,000",
          "10,000+",
        ],
      },
      {
        name: "number_of_departments",
        label: "Number of departments",
        type: "select",
        required: true,
        options: ["1-5", "6-10", "11-15", "16-20", "21-30", "30+"],
      },
      {
        name: "department",
        label: "Department (optional)",
        type: "text",
        placeholder: "e.g. Computer Science",
      },
    ],
  },
  {
    id: "company",
    label: "Company",
    description: "Hire and collaborate with vetted talent.",
    fields: [
      {
        name: "company_name",
        label: "Company name",
        type: "text",
        required: true,
        placeholder: "e.g. Acme Corp",
      },
      {
        name: "industry",
        label: "Industry",
        type: "select",
        required: true,
        options: [
          "Technology",
          "Finance",
          "Healthcare",
          "Education",
          "E-commerce",
          "Manufacturing",
          "Consulting",
          "Other",
        ],
      },
      {
        name: "hiring_needs",
        full: true,
        label: "Hiring / collaboration needs",
        type: "multiselect",
        required: true,
        options: ["Internships", "Full-time hiring", "Projects", "Mentorship"],
      },
      {
        name: "company_size",
        label: "Company size",
        type: "select",
        required: true,
        options: ["1-10", "11-50", "51-200", "201-1000", "1000+"],
      },
    ],
  },
];

export const COMMON_FIELDS: FieldConfig[] = [
  {
    name: "full_name",
    label: "Full name",
    type: "text",
    required: true,
    placeholder: "e.g. Aditi Sharma",
  },
  { name: "email", label: "Email", type: "email", required: true, placeholder: "you@example.com" },
  {
    name: "contact_number",
    label: "Contact number",
    type: "tel",
    required: true,
    placeholder: "e.g. +91 98765 43210",
  },
  { name: "state", label: "State", type: "select", required: true, options: STATES },
  {
    name: "city",
    label: "City",
    type: "combobox",
    required: true,
    placeholder: "Type or choose your city",
    dependsOn: "state",
    optionsBy: STATE_CITIES,
  },
  {
    name: "additional_notes",
    label: "Anything else you'd like us to know?",
    type: "textarea",
    full: true,
    placeholder: "Questions, context, or what you're hoping to get from SwapSkill...",
  },
];

export const getRoleConfig = (role: WaitlistRole): RoleConfig => ROLES.find((r) => r.id === role)!;

export type FieldValue = string | string[];
export type WaitlistFormValues = Record<string, FieldValue>;
