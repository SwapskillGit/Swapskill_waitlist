import type { AdminSubmission } from "./admin.functions";
import { ROLES, getRoleConfig } from "./waitlist-config";
import type { WaitlistRole } from "./waitlist-config";

const CORE = [
  "id",
  "role",
  "full_name",
  "email",
  "contact_number",
  "state",
  "city",
  "early_join_interest",
  "additional_notes",
  "created_at",
  "updated_at",
] as const;

function escape(value: unknown) {
  if (value === null || value === undefined) return "";
  const text = Array.isArray(value) ? value.join("; ") : String(value);
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

/** Every core column plus every role-specific field across all five roles. */
export function submissionsToCsv(rows: AdminSubmission[]) {
  const roleFields: { key: string; label: string }[] = [];
  for (const role of ROLES) {
    for (const field of getRoleConfig(role.id as WaitlistRole).fields) {
      if (roleFields.some((f) => f.key === field.name)) continue;
      roleFields.push({ key: field.name, label: `${role.label}: ${field.label}` });
    }
  }

  const header = [...CORE, ...roleFields.map((f) => f.label)].map(escape).join(",");
  const lines = rows.map((row) =>
    [
      ...CORE.map((key) => escape(row[key])),
      ...roleFields.map((f) => escape(row.role_details[f.key])),
    ].join(","),
  );

  return [header, ...lines].join("\n");
}

export function downloadCsv(filename: string, csv: string) {
  const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
