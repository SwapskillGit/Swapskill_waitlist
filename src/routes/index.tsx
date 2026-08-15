import { createFileRoute } from "@tanstack/react-router";

import { WaitlistFlow } from "@/components/waitlist/WaitlistFlow";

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
    <main className="min-h-screen bg-background px-4 py-16">
      <div className="mx-auto w-full max-w-2xl">
        <header className="text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
            SwapSkill
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            Join the waitlist
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
            Students, startups, mentors, institutions and companies — tell us who you are and get
            early access.
          </p>
        </header>

        <section className="mt-10">
          <WaitlistFlow />
        </section>
      </div>
    </main>
  );
}
