import { useRef, useState } from "react";
import { ArrowLeft, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { WaitlistField } from "./WaitlistField";
import { useWaitlist } from "./waitlist-context";
import { COMMON_FIELDS, getRoleConfig } from "@/lib/waitlist-config";
import { submitWaitlist, validateWaitlist } from "@/lib/waitlist-submit";

type Status = "idle" | "submitting" | "error";

/** Step 3: the role-specific form. Submission happens only here. */
export function WaitlistFormStep() {
  const { selectedRole, values, setValue, interest, setInterest, setStep, session } = useWaitlist();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const submitting = useRef(false);

  if (!selectedRole) return null;
  const roleConfig = getRoleConfig(selectedRole);

  const update = (name: string, value: string | string[]) => {
    setValue(name, value);
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (submitting.current) return;

    const validationErrors = validateWaitlist(selectedRole, values, interest);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatus("idle");
      return;
    }

    submitting.current = true;
    setStatus("submitting");
    setErrorMessage("");
    try {
      await submitWaitlist(selectedRole, values, interest, session?.user.id ?? null);
      setStep("done");
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Something went wrong.");
      setStatus("error");
    } finally {
      submitting.current = false;
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex items-center gap-3">
        <Button type="button" variant="ghost" size="sm" onClick={() => setStep("role")}>
          <ArrowLeft className="mr-1 h-4 w-4" aria-hidden />
          Back
        </Button>
        <span className="text-sm text-muted-foreground">Joining as {roleConfig.label}</span>
      </div>

      <h2 className="mt-4 text-2xl font-semibold tracking-tight">{roleConfig.label} details</h2>

      <div className="mt-6 space-y-5">
        {COMMON_FIELDS.filter((f) => f.name !== "additional_notes").map((field) => (
          <WaitlistField
            key={field.name}
            field={field}
            value={values[field.name]}
            {...(errors[field.name] ? { error: errors[field.name] } : {})}
            onChange={(value) => update(field.name, value)}
          />
        ))}

        {roleConfig.fields.map((field) => (
          <WaitlistField
            key={field.name}
            field={field}
            value={values[field.name]}
            {...(errors[field.name] ? { error: errors[field.name] } : {})}
            onChange={(value) => update(field.name, value)}
          />
        ))}

        <div className="space-y-2">
          <Label>
            How interested are you in joining early? <span className="text-destructive">*</span>
          </Label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                aria-pressed={interest === n}
                onClick={() => setInterest(n)}
                className={cn(
                  "h-11 w-11 rounded-lg border text-sm font-medium transition-colors",
                  interest === n
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-muted-foreground hover:border-primary/50",
                )}
              >
                {n}
              </button>
            ))}
          </div>
          {errors["early_join_interest"] ? (
            <p className="text-sm text-destructive">{errors["early_join_interest"]}</p>
          ) : null}
        </div>

        {COMMON_FIELDS.filter((f) => f.name === "additional_notes").map((field) => (
          <WaitlistField
            key={field.name}
            field={field}
            value={values[field.name]}
            {...(errors[field.name] ? { error: errors[field.name] } : {})}
            onChange={(value) => update(field.name, value)}
          />
        ))}
      </div>

      {status === "error" ? (
        <div
          role="alert"
          className="mt-6 rounded-lg border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive"
        >
          {errorMessage} You can try submitting again.
        </div>
      ) : null}

      <Button type="submit" className="mt-6 w-full" size="lg" disabled={status === "submitting"}>
        {status === "submitting" ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />
            Submitting...
          </>
        ) : status === "error" ? (
          "Retry submission"
        ) : (
          "Join the waitlist"
        )}
      </Button>
    </form>
  );
}
