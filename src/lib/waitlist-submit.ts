import type { WaitlistFormValues, WaitlistRole } from "./waitlist-config";
import { submitWaitlistFn } from "./waitlist.functions";

export { validateFields, validateWaitlist } from "./waitlist-validation";

export interface SubmitResult {
  ok: boolean;
  duplicate?: boolean;
  message?: string;
  errors?: Record<string, string>;
}

/**
 * Persists the full submission through the server function: core columns +
 * every role-specific answer inside the `role_details` JSONB column.
 * Nothing collected is discarded, and success is only returned once the
 * database confirms the inserted row.
 */
export async function submitWaitlist(
  role: WaitlistRole,
  values: WaitlistFormValues,
  interest: number,
): Promise<SubmitResult> {
  const result = await submitWaitlistFn({ data: { role, values, interest } });
  return result as SubmitResult;
}
