import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2, X } from "lucide-react";
import * as DialogPrimitive from "@radix-ui/react-dialog";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { AuthStep } from "./AuthStep";
import { RoleSelectStep } from "./RoleSelectStep";
import { WaitlistFormStep } from "./WaitlistFlow";
import { useWaitlist } from "./waitlist-context";

export function WaitlistDialog() {
  const { open, closeWaitlist, step, setStep, session, resetAfterSuccess, setValue } =
    useWaitlist();

  // When an authenticated user reaches the form, make sure they haven't
  // already registered — no duplicate submissions.
  useEffect(() => {
    if (step !== "form" || !session) return;
    let cancelled = false;
    setValue("email", session.user.email ?? "");
    supabase
      .from("waitlist_submissions")
      .select("id")
      .eq("user_id", session.user.id)
      .maybeSingle()
      .then(({ data }) => {
        if (!cancelled && data) setStep("already");
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, session]);

  return (
    <Dialog open={open} onOpenChange={(next) => (next ? null : closeWaitlist())}>
      <DialogContent
        showCloseButton={false}
        overlayClassName="bg-foreground/40 backdrop-blur-sm"
        className="flex max-h-[92dvh] w-[calc(100vw-1.5rem)] flex-col gap-0 overflow-hidden rounded-2xl border-border p-0 shadow-2xl sm:max-w-3xl"
      >
        <DialogTitle className="sr-only">Join the SwapSkill waitlist</DialogTitle>
        <DialogDescription className="sr-only">
          Choose your role and complete the waitlist form.
        </DialogDescription>

        <div className="flex shrink-0 items-center justify-between border-b border-border px-6 py-4 sm:px-8">
          <span className="text-base font-semibold tracking-tight">SwapSkill</span>
          <DialogPrimitive.Close
            aria-label="Close"
            className="grid h-9 w-9 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="h-5 w-5" aria-hidden />
          </DialogPrimitive.Close>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-6 py-8 sm:px-10 sm:py-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
            >
              {step === "role" ? <RoleSelectStep /> : null}
              {step === "auth" ? <AuthStep /> : null}
              {step === "form" ? (
                session ? (
                  <WaitlistFormStep />
                ) : (
                  <div className="grid place-items-center py-16">
                    <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" aria-hidden />
                  </div>
                )
              ) : null}
              {step === "done" ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-primary" aria-hidden />
                  <h2 className="mt-4 text-2xl font-semibold tracking-tight">
                    You're on the waitlist
                  </h2>
                  <p className="mt-2 text-muted-foreground">
                    We've saved your details and will reach out soon.
                  </p>
                  <Button className="mt-6 rounded-xl" onClick={closeWaitlist}>
                    Done
                  </Button>
                </div>
              ) : null}
              {step === "already" ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-primary" aria-hidden />
                  <h2 className="mt-4 text-2xl font-semibold tracking-tight">
                    You're already on the SwapSkill waitlist.
                  </h2>
                  <p className="mt-2 text-muted-foreground">
                    We'll be in touch as soon as early access opens up.
                  </p>
                  <div className="mt-6 flex justify-center gap-3">
                    <Button variant="outline" className="rounded-xl" onClick={resetAfterSuccess}>
                      Back to roles
                    </Button>
                    <Button className="rounded-xl" onClick={closeWaitlist}>
                      Close
                    </Button>
                  </div>
                </div>
              ) : null}
            </motion.div>
          </AnimatePresence>
        </div>
      </DialogContent>
    </Dialog>
  );
}
