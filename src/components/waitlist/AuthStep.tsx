import { useState } from "react";
import { ArrowLeft, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { getRoleConfig } from "@/lib/waitlist-config";
import { useWaitlist } from "./waitlist-context";

export function AuthStep() {
  const { selectedRole, setStep, setValue } = useWaitlist();
  const [mode, setMode] = useState<"signup" | "login">("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const roleLabel = selectedRole ? getRoleConfig(selectedRole).label : "";

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    setNotice("");

    try {
      const credentials = { email: email.trim().toLowerCase(), password };
      const { data, error: authError } =
        mode === "signup"
          ? await supabase.auth.signUp({
              ...credentials,
              options: { emailRedirectTo: window.location.origin },
            })
          : await supabase.auth.signInWithPassword(credentials);

      if (authError) throw authError;

      if (!data.session) {
        setNotice("Check your email to confirm your account, then come back and log in.");
        return;
      }

      // Role is preserved in context — go straight to the role-specific form.
      setValue("email", credentials.email);
      setStep("form");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <Button type="button" variant="ghost" size="sm" onClick={() => setStep("role")}>
        <ArrowLeft className="mr-1 h-4 w-4" aria-hidden />
        Back
      </Button>

      <div className="mt-4 text-center">
        <h2 className="text-2xl font-semibold tracking-tight">
          {mode === "signup" ? "Create your account" : "Welcome back"}
        </h2>
        <p className="mt-2 text-muted-foreground">
          {roleLabel ? `Continuing as ${roleLabel}.` : ""} One quick step before your waitlist form.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mx-auto mt-6 max-w-sm space-y-4">
        <div className="space-y-2">
          <Label htmlFor="waitlist-auth-email">Email</Label>
          <Input
            id="waitlist-auth-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="waitlist-auth-password">Password</Label>
          <Input
            id="waitlist-auth-password"
            type="password"
            autoComplete={mode === "signup" ? "new-password" : "current-password"}
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {error ? (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        ) : null}
        {notice ? <p className="text-sm text-muted-foreground">{notice}</p> : null}

        <Button type="submit" className="w-full" disabled={busy}>
          {busy ? <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden /> : null}
          {mode === "signup" ? "Create account & continue" : "Log in & continue"}
        </Button>

        <p className="text-center text-sm text-muted-foreground">
          {mode === "signup" ? "Already have an account?" : "New to SwapSkill?"}{" "}
          <button
            type="button"
            className="font-medium text-foreground underline underline-offset-4"
            onClick={() => {
              setMode(mode === "signup" ? "login" : "signup");
              setError("");
              setNotice("");
            }}
          >
            {mode === "signup" ? "Log in" : "Create an account"}
          </button>
        </p>
      </form>
    </div>
  );
}
