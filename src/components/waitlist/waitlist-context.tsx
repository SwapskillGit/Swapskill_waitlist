import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Session } from "@supabase/supabase-js";

import { supabase } from "@/integrations/supabase/client";
import type { FieldValue, WaitlistFormValues, WaitlistRole } from "@/lib/waitlist-config";

export type WaitlistStep = "role" | "auth" | "form" | "done" | "already";

interface WaitlistState {
  open: boolean;
  step: WaitlistStep;
  selectedRole: WaitlistRole | null;
  values: WaitlistFormValues;
  interest: number;
  session: Session | null;
  sessionLoaded: boolean;
  openWaitlist: () => void;
  closeWaitlist: () => void;
  setStep: (step: WaitlistStep) => void;
  selectRole: (role: WaitlistRole) => void;
  setValue: (name: string, value: FieldValue) => void;
  setInterest: (n: number) => void;
  resetAfterSuccess: () => void;
  /** role → auth (if needed) → form */
  continueFromRole: () => void;
}

const WaitlistContext = createContext<WaitlistState | null>(null);

export function WaitlistProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<WaitlistStep>("role");
  const [selectedRole, setSelectedRole] = useState<WaitlistRole | null>(null);
  // Single shared object: nothing is lost across steps or modal transitions.
  const [values, setValues] = useState<WaitlistFormValues>({});
  const [interest, setInterest] = useState(3);
  const [session, setSession] = useState<Session | null>(null);
  const [sessionLoaded, setSessionLoaded] = useState(false);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, next) => {
      setSession(next);
      setSessionLoaded(true);
    });
    supabase.auth.getSession().then(({ data: { session: current } }) => {
      setSession(current);
      setSessionLoaded(true);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const setValue = useCallback((name: string, value: FieldValue) => {
    setValues((prev) => ({ ...prev, [name]: value }));
  }, []);

  const value = useMemo<WaitlistState>(
    () => ({
      open,
      step,
      selectedRole,
      values,
      interest,
      session,
      sessionLoaded,
      openWaitlist: () => {
        setOpen(true);
        setStep((prev) => (prev === "done" || prev === "already" ? "role" : prev));
      },
      // Closing never writes anything to the database; state is simply kept
      // in memory so a reopened modal remembers the chosen role.
      closeWaitlist: () => setOpen(false),
      setStep,
      selectRole: (role) => setSelectedRole(role),
      setValue,
      setInterest,
      resetAfterSuccess: () => {
        setSelectedRole(null);
        setValues({});
        setInterest(3);
        setStep("role");
      },
      continueFromRole: () => {
        if (!selectedRole) return;
        setStep(session ? "form" : "auth");
      },
    }),
    [open, step, selectedRole, values, interest, session, sessionLoaded, setValue],
  );

  return <WaitlistContext.Provider value={value}>{children}</WaitlistContext.Provider>;
}

export function useWaitlist() {
  const ctx = useContext(WaitlistContext);
  if (!ctx) throw new Error("useWaitlist must be used inside WaitlistProvider");
  return ctx;
}
