import { supabase } from "@/integrations/supabase/client";
import {
  COMMON_FIELDS,
  getRoleConfig,
  type FieldConfig,
  type WaitlistFormValues,
  type WaitlistRole,
} from "./waitlist-config";

const MAX_TEXT = 2000;

const isEmpty = (value: unknown) =>
  value === undefined ||
  value === null ||
  (typeof value === "string" && value.trim() === "") ||
  (Array.isArray(value) && value.length === 0);

export function validateFields(
  fields: FieldConfig[],
  values: WaitlistFormValues,
): Record<string, string> {
  const errors: Record<string, string> = {};

  for (const field of fields) {
    const value = values[field.name];

    if (field.required && isEmpty(value)) {
      errors[field.name] = `${field.label} is required`;
      continue;
    }
    if (isEmpty(value)) continue;

    if (typeof value === "string") {
      if (value.trim().length > MAX_TEXT) {
        errors[field.name] = `${field.label} must be under ${MAX_TEXT} characters`;
      } else if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())) {
        errors[field.name] = "Enter a valid email address";
      } else if (field.type === "tel" && !/^[+()\-\s0-9]{7,20}$/.test(value.trim())) {
        errors[field.name] = "Enter a valid contact number";
      } else if (field.type === "number" && !/^\d{1,6}$/.test(value.trim())) {
        errors[field.name] = `${field.label} must be a number`;
      }
    }
  }

  return errors;
}

export function validateWaitlist(
  role: WaitlistRole,
  values: WaitlistFormValues,
  interest: number,
): Record<string, string> {
  const errors = {
    ...validateFields(COMMON_FIELDS, values),
    ...validateFields(getRoleConfig(role).fields, values),
  };
  if (!Number.isInteger(interest) || interest < 1 || interest > 5) {
    errors["early_join_interest"] = "Select an interest level between 1 and 5";
  }
  return errors;
}

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

/**
 * Persists the full submission: core columns + every role-specific answer
 * inside the `role_details` JSONB column. Nothing collected is discarded.
 */
export async function submitWaitlist(
  role: WaitlistRole,
  values: WaitlistFormValues,
  interest: number,
  userId: string | null = null,
): Promise<void> {
  const roleDetails: Record<string, string | string[]> = {};
  for (const field of getRoleConfig(role).fields) {
    const value = values[field.name];
    if (isEmpty(value)) continue;
    roleDetails[field.name] = Array.isArray(value) ? value : str(value);
  }

  const notes = str(values["additional_notes"]);

  const { error } = await supabase.from("waitlist_submissions").insert({
    user_id: userId,
    role,
    full_name: str(values["full_name"]),
    email: str(values["email"]).toLowerCase(),
    contact_number: str(values["contact_number"]),
    state: str(values["state"]),
    city: str(values["city"]),
    early_join_interest: interest,
    additional_notes: notes === "" ? null : notes,
    role_details: roleDetails,
  });

  if (error) {
    if (error.code === "23505") {
      throw new Error("This email is already on the waitlist for this role.");
    }
    throw new Error(error.message || "We couldn't save your submission. Please try again.");
  }
}
