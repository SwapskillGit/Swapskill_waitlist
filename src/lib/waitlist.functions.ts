import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";
import { createClient } from "@supabase/supabase-js";

import type { Database } from "@/integrations/supabase/types";
import { getRoleConfig, type WaitlistFormValues, type WaitlistRole } from "./waitlist-config";
import { validateWaitlist } from "./waitlist-validation";

interface SubmitInput {
  role: WaitlistRole;
  values: WaitlistFormValues;
  interest: number;
}

const isEmpty = (value: unknown) =>
  value === undefined ||
  value === null ||
  (typeof value === "string" && value.trim() === "") ||
  (Array.isArray(value) && value.length === 0);

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

/**
 * Server-side submission: validation runs again on the server (the client
 * checks are UX only) and the insert goes through the Data API with the
 * publishable key, so RLS still applies. When the caller is signed in the
 * bearer token is attached by `attachSupabaseAuth`, and the row is written as
 * that user; otherwise it is stored as an anonymous submission.
 */
export const submitWaitlistFn = createServerFn({ method: "POST" })
  .validator((input: SubmitInput) => input)
  .handler(async ({ data }) => {
    const { role, values, interest } = data;

    const errors = validateWaitlist(role, values, interest);
    if (Object.keys(errors).length > 0) {
      return { ok: false as const, errors, message: "Please fix the highlighted fields." };
    }

    const url =
      process.env["SUPABASE_URL"] ||
      process.env["VITE_SUPABASE_URL"] ||
      import.meta.env["VITE_SUPABASE_URL"];
    const key =
      process.env["SUPABASE_PUBLISHABLE_KEY"] ||
      process.env["VITE_SUPABASE_PUBLISHABLE_KEY"] ||
      import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"];

    if (!url || !key) {
      console.error(
        "Missing Supabase environment variables (SUPABASE_URL / SUPABASE_PUBLISHABLE_KEY)",
      );
      return {
        ok: false as const,
        message: "Waitlist service is temporarily unavailable. Please try again later.",
      };
    }

    const authHeader = getRequestHeader("authorization") ?? "";
    const token = authHeader.toLowerCase().startsWith("bearer ") ? authHeader.slice(7) : "";

    const client = createClient<Database>(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: {
        fetch: (input, init) => {
          const h = new Headers(init?.headers);
          h.set("apikey", key);
          if (token) h.set("Authorization", `Bearer ${token}`);
          else if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`)
            h.delete("Authorization");
          return fetch(input, { ...init, headers: h });
        },
      },
    });

    // The user id is derived from the verified token, never from the client
    // payload, so nobody can submit on someone else's behalf.
    let userId: string | null = null;
    if (token) {
      const { data: userData } = await client.auth.getUser(token);
      userId = userData.user?.id ?? null;
    }

    const roleDetails: Record<string, string | string[]> = {};
    for (const field of getRoleConfig(role).fields) {
      const value = values[field.name];
      if (isEmpty(value)) continue;
      roleDetails[field.name] = Array.isArray(value) ? value : str(value);
    }

    const notes = str(values["additional_notes"]);

    // No RETURNING clause: anonymous submitters intentionally have no SELECT
    // policy on the table, so a representation read would fail the write.
    const { error } = await client.from("waitlist_submissions").insert({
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
      // Only the email+role unique index means "already on the waitlist".
      // Any other constraint failure is a plain error, not a duplicate.
      const details = `${error.message ?? ""} ${error.details ?? ""}`;
      const isEmailRoleDuplicate =
        error.code === "23505" && details.includes("waitlist_submissions_email_role_idx");
      if (isEmailRoleDuplicate) {
        return {
          ok: false as const,
          duplicate: true as const,
          message: "This email is already on the waitlist for this role.",
        };
      }

      console.error("waitlist insert failed", error);
      return {
        ok: false as const,
        message: "We couldn't save your submission. Please try again.",
      };
    }

    // Success is only reported once the database confirms the written row.
    return { ok: true as const };
  });
