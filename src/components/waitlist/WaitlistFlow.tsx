import { useRef, useState } from "react";
import { ArrowLeft, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { WaitlistField } from "./WaitlistField";
import { getRoleVisual } from "./role-visuals";
import { useWaitlist } from "./waitlist-context";
import { COMMON_FIELDS, getRoleConfig, type FieldConfig } from "@/lib/waitlist-config";
import { submitWaitlist, validateWaitlist } from "@/lib/waitlist-submit";

type Status = "idle" | "submitting" | "error";

/** Step 3: the role-specific form. Submission happens only here. */
export function WaitlistFormStep() {
  const { selectedRole, values, setValue, interest, setInterest, setStep } = useWaitlist();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const submitting = useRef(false);

  if (!selectedRole) return null;
  const roleConfig = getRoleConfig(selectedRole);
  const { Icon, iconClass, label } = getRoleVisual(selectedRole);

  const update = (name: string, value: string | string[]) => {
    setValue(name, value);
    // Dependent fields reset when their parent changes (state → city).
    if (name === "state") setValue("city", "");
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
      const result = await submitWaitlist(selectedRole, values, interest);
      if (result.ok) {
        setStep("done");
        return;
      }
      if (result.duplicate) {
        setStep("already");
        return;
      }
      if (result.errors) setErrors(result.errors);
      setErrorMessage(result.message ?? "We couldn't save your submission.");
      setStatus("error");
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Something went wrong.");
      setStatus("error");
    } finally {
      submitting.current = false;
    }
  };


  const renderField = (field: FieldConfig) => (
    <WaitlistField
      key={field.name}
      field={field}
      value={values[field.name]}
      dependencyValue={field.dependsOn ? values[field.dependsOn] : undefined}
      {...(errors[field.name] ? { error: errors[field.name] } : {})}
      onChange={(value) => update(field.name, value)}
    />
  );

  return (
    <form onSubmit={handleSubmit}>
      <button
        type="button"
        onClick={() => setStep("role")}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Change role
      </button>

      <div className="mt-6 flex items-start gap-4">
        <span
          className={cn("grid h-12 w-12 shrink-0 place-items-center rounded-2xl", iconClass)}
          aria-hidden
        >
          <Icon className="h-6 w-6" />
        </span>
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Joining as {/^[AEIOU]/i.test(label) ? "an" : "a"} {label}
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight">Tell us a little about you</h2>
        </div>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {COMMON_FIELDS.filter((f) => f.name !== "additional_notes").map(renderField)}
        {roleConfig.fields.map(renderField)}
      </div>

      <div className="mt-8 space-y-3">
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
                "h-12 w-12 rounded-xl border text-sm font-medium transition-colors",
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

      <div className="mt-6">
        {COMMON_FIELDS.filter((f) => f.name === "additional_notes").map(renderField)}
      </div>

      {status === "error" ? (
        <div
          role="alert"
          className="mt-6 rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive"
        >
          {errorMessage} You can try submitting again.
        </div>
      ) : null}

      <Button
        type="submit"
        className="mt-8 h-12 w-full rounded-xl text-base"
        size="lg"
        disabled={status === "submitting"}
      >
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
