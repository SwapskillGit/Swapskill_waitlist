import { createFileRoute } from "@tanstack/react-router";

import { JoinWaitlistButton } from "@/components/waitlist/JoinWaitlistButton";
import { WaitlistDialog } from "@/components/waitlist/WaitlistDialog";
import { WaitlistProvider } from "@/components/waitlist/waitlist-context";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SwapSkill Waitlist — Swap skills, build together" },
      {
        name: "description",
        content:
          "Join the SwapSkill waitlist as a student, startup, mentor, institution or company and get early access.",
      },
      { property: "og:title", content: "SwapSkill Waitlist" },
      {
        property: "og:description",
        content:
          "Join the SwapSkill waitlist as a student, startup, mentor, institution or company and get early access.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <WaitlistProvider>
      <header className="border-b border-border">
        <nav className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4">
          <span className="text-lg font-semibold tracking-tight">SwapSkill</span>
          <JoinWaitlistButton className="rounded-full" />
        </nav>
      </header>

      <main className="bg-background">
        <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:py-28">
          <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
            Coming soon
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">
            Where Skills Meet Opportunity.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            SwapSkill connects students, startups, mentors, institutions and companies through
            skills, collaboration and real-world opportunities.
          </p>
          <div className="mt-8 flex justify-center">
            <JoinWaitlistButton size="lg" className="rounded-full">
              Join the Waitlist
            </JoinWaitlistButton>
          </div>
        </section>

        <section className="border-t border-border bg-muted/30">
          <div className="mx-auto max-w-3xl px-4 py-20 text-center">
            <h2 className="text-3xl font-semibold tracking-tight">
              Ready to be part of what's next?
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
              Join the SwapSkill waitlist and be among the first to experience a new way to learn,
              collaborate and create opportunities.
            </p>
            <div className="mt-8 flex justify-center">
              <JoinWaitlistButton size="lg" className="rounded-full">
                Join the Waitlist
              </JoinWaitlistButton>
            </div>
          </div>
        </section>
      </main>

      <WaitlistDialog />
    </WaitlistProvider>
  );
}
