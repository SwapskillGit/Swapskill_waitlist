import { useRef, useState } from "react";
import { ArrowLeft, CheckCircle2, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { WaitlistField } from "./WaitlistField";
import {
  COMMON_FIELDS,
  ROLES,
  getRoleConfig,
  type FieldValue,
  type WaitlistFormValues,
  type WaitlistRole,
} from "@/lib/waitlist-config";
import { submitWaitlist, validateWaitlist } from "@/lib/waitlist-submit";

type Status = "idle" | "submitting" | "success" | "error";

export function WaitlistFlow() {
  const [role, setRole] = useState<WaitlistRole | null>(null);
  // One shared state object: values survive scrolling and step changes.
  const [values, setValues] = useState<WaitlistFormValues>({});
  const [interest, setInterest] = useState(3);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const submitting = useRef(false);

  const setValue = (name: string, value: FieldValue) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!role || submitting.current) return;

    const validationErrors = validateWaitlist(role, values, interest);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatus("idle");
      return;
    }

    submitting.current = true;
    setStatus("submitting");
    setErrorMessage("");
    try {
      await submitWaitlist(role, values, interest);
      setStatus("success");
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Something went wrong.");
      setStatus("error");
    } finally {
      submitting.current = false;
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-border bg-card p-10 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-primary" aria-hidden />
        <h2 className="mt-4 text-2xl font-semibold">You're on the waitlist</h2>
        <p className="mt-2 text-muted-foreground">
          Thanks {typeof values["full_name"] === "string" ? values["full_name"] : ""} — we've saved
          your details and will reach out soon.
        </p>
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => {
            setRole(null);
            setValues({});
            setInterest(3);
            setErrors({});
            setStatus("idle");
          }}
        >
          Add another registration
        </Button>
      </div>
    );
  }

  if (!role) {
    return (
      <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
        <h2 className="text-2xl font-semibold">Who are you joining as?</h2>
        <p className="mt-1 text-muted-foreground">Select one role to continue.</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {ROLES.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setRole(r.id)}
              className="rounded-xl border border-border bg-background p-4 text-left transition-colors hover:border-primary"
            >
              <span className="block font-medium">{r.label}</span>
              <span className="mt-1 block text-sm text-muted-foreground">{r.description}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const roleConfig = getRoleConfig(role);

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-card p-6 sm:p-8">
      <div className="flex items-center gap-3">
        <Button type="button" variant="ghost" size="sm" onClick={() => setRole(null)}>
          <ArrowLeft className="mr-1 h-4 w-4" aria-hidden />
          Back
        </Button>
        <span className="text-sm text-muted-foreground">Joining as {roleConfig.label}</span>
      </div>

      <h2 className="mt-4 text-2xl font-semibold">{roleConfig.label} details</h2>

      <div className="mt-6 space-y-5">
        {COMMON_FIELDS.filter((f) => f.name !== "additional_notes").map((field) => (
          <WaitlistField
            key={field.name}
            field={field}
            value={values[field.name]}
            {...(errors[field.name] ? { error: errors[field.name] } : {})}
            onChange={(value) => setValue(field.name, value)}
          />
        ))}

        {roleConfig.fields.map((field) => (
          <WaitlistField
            key={field.name}
            field={field}
            value={values[field.name]}
            {...(errors[field.name] ? { error: errors[field.name] } : {})}
            onChange={(value) => setValue(field.name, value)}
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
                  "h-10 w-10 rounded-lg border text-sm font-medium transition-colors",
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
            onChange={(value) => setValue(field.name, value)}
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

      <Button type="submit" className="mt-6 w-full" disabled={status === "submitting"}>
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
