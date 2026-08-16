import { createServerFn } from "@tanstack/react-start";

import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export interface AdminSubmission {
  id: string;
  role: string;
  full_name: string;
  email: string;
  contact_number: string;
  state: string;
  city: string;
  early_join_interest: number;
  additional_notes: string | null;
  role_details: Record<string, string | string[] | number | null>;
  created_at: string;
  updated_at: string;
}

/** True only when the verified caller holds the admin role in the database. */
export const isAdminFn = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (error) {
      console.error("has_role failed", error);
      return { isAdmin: false, userId: context.userId };
    }
    return { isAdmin: Boolean(data), userId: context.userId };
  });

/**
 * All waitlist submissions. The role check happens server-side and RLS also
 * restricts the read to admins, so a non-admin gets nothing either way.
 */
export const listSubmissionsFn = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: isAdmin } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (!isAdmin) throw new Error("Forbidden");

    const { data, error } = await context.supabase
      .from("waitlist_submissions")
      .select(
        "id, role, full_name, email, contact_number, state, city, early_join_interest, additional_notes, role_details, created_at, updated_at",
      )
      .order("created_at", { ascending: false })
      .limit(5000);

    if (error) {
      console.error("waitlist read failed", error);
      throw new Error("Could not load submissions.");
    }

    return (data ?? []).map((row) => ({
      ...row,
      role_details: (row.role_details ?? {}) as Record<string, string | string[] | number | null>,
    })) as AdminSubmission[];
  });
