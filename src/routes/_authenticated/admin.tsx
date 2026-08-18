import { useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMemo, useState } from "react";

import { SubmissionDetail } from "@/components/admin/SubmissionDetail";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { downloadCsv, submissionsToCsv } from "@/lib/admin-csv";
import { isAdminFn, listSubmissionsFn, type AdminSubmission } from "@/lib/admin.functions";
import { ROLES } from "@/lib/waitlist-config";

export const Route = createFileRoute("/_authenticated/admin")({
  component: AdminPage,
  head: () => ({
    meta: [
      { title: "Waitlist admin | SwapSkill" },
      {
        name: "description",
        content: "Review, filter and export every SwapSkill waitlist registration.",
      },
      { property: "og:title", content: "Waitlist admin | SwapSkill" },
      {
        property: "og:description",
        content: "Review, filter and export every SwapSkill waitlist registration.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
});

const PAGE_SIZE = 20;
const ROLE_LABEL = Object.fromEntries(ROLES.map((r) => [r.id, r.label]));

/** Text searched across name, email and the org-style role fields. */
function searchBlob(row: AdminSubmission) {
  const org = ["college", "startup_name", "institution_name", "company_name", "company"]
    .map((k) => row.role_details[k])
    .filter(Boolean)
    .join(" ");
  return `${row.full_name} ${row.email} ${org}`.toLowerCase();
}

function AdminPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const checkAdmin = useServerFn(isAdminFn);
  const listSubmissions = useServerFn(listSubmissionsFn);

  const adminQuery = useQuery({ queryKey: ["is-admin"], queryFn: () => checkAdmin({}) });
  const isAdmin = adminQuery.data?.isAdmin === true;

  const submissionsQuery = useQuery({
    queryKey: ["waitlist-submissions"],
    queryFn: () => listSubmissions({}),
    enabled: isAdmin,
  });

  const [search, setSearch] = useState("");
  const [role, setRole] = useState("all");
  const [state, setState] = useState("all");
  const [city, setCity] = useState("all");
  const [sort, setSort] = useState<"newest" | "oldest">("newest");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<AdminSubmission | null>(null);

  const rows = useMemo(() => submissionsQuery.data ?? [], [submissionsQuery.data]);

  const states = useMemo(
    () => Array.from(new Set(rows.map((r) => r.state).filter(Boolean))).sort(),
    [rows],
  );
  const cities = useMemo(
    () =>
      Array.from(
        new Set(
          rows
            .filter((r) => state === "all" || r.state === state)
            .map((r) => r.city)
            .filter(Boolean),
        ),
      ).sort(),
    [rows, state],
  );

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    const list = rows.filter((r) => {
      if (role !== "all" && r.role !== role) return false;
      if (state !== "all" && r.state !== state) return false;
      if (city !== "all" && r.city !== city) return false;
      if (term && !searchBlob(r).includes(term)) return false;
      return true;
    });
    return list.sort((a, b) =>
      sort === "newest"
        ? b.created_at.localeCompare(a.created_at)
        : a.created_at.localeCompare(b.created_at),
    );
  }, [rows, role, state, city, search, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageRows = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const counts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const r of rows) map[r.role] = (map[r.role] ?? 0) + 1;
    return map;
  }, [rows]);

  async function handleSignOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    void navigate({ to: "/auth", replace: true });
  }

  if (adminQuery.isLoading) {
    return <CenterNote>Checking your access…</CenterNote>;
  }

  if (!isAdmin) {
    return (
      <CenterNote>
        <p className="text-lg font-semibold text-foreground">Admin access required</p>
        <p className="mt-2 text-sm text-muted-foreground">
          Your account doesn't have the admin role, so waitlist data stays hidden.
        </p>
        <Button className="mt-6" variant="outline" onClick={handleSignOut}>
          Sign out
        </Button>
      </CenterNote>
    );
  }

  return (
    <main className="min-h-screen bg-muted/30 px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              SwapSkill waitlist
            </h1>
            <p className="text-sm text-muted-foreground">
              Every registration collected from the landing page.
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() =>
                downloadCsv(
                  `swapskill-waitlist-${new Date().toISOString().slice(0, 10)}.csv`,
                  submissionsToCsv(filtered),
                )
              }
              disabled={filtered.length === 0}
            >
              Export CSV
            </Button>
            <Button variant="ghost" onClick={handleSignOut}>
              Sign out
            </Button>
          </div>
        </header>

        <section className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          <StatCard label="Total" value={rows.length} />
          {ROLES.map((r) => (
            <StatCard key={r.id} label={r.label} value={counts[r.id] ?? 0} />
          ))}
        </section>

        <section className="mt-6 grid gap-3 rounded-xl border border-border bg-card p-4 sm:grid-cols-2 lg:grid-cols-5">
          <Input
            placeholder="Search name, email, college or company"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="lg:col-span-2"
          />
          <FilterSelect
            value={role}
            onChange={(v) => {
              setRole(v);
              setPage(1);
            }}
            placeholder="All roles"
            options={ROLES.map((r) => ({ value: r.id, label: r.label }))}
            allLabel="All roles"
          />
          <FilterSelect
            value={state}
            onChange={(v) => {
              setState(v);
              setCity("all");
              setPage(1);
            }}
            placeholder="All states"
            options={states.map((s) => ({ value: s, label: s }))}
            allLabel="All states"
          />
          <FilterSelect
            value={city}
            onChange={(v) => {
              setCity(v);
              setPage(1);
            }}
            placeholder="All cities"
            options={cities.map((c) => ({ value: c, label: c }))}
            allLabel="All cities"
          />
        </section>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">
            {filtered.length} {filtered.length === 1 ? "registration" : "registrations"}
          </p>
          <FilterSelect
            value={sort}
            onChange={(v) => setSort(v as "newest" | "oldest")}
            placeholder="Sort"
            options={[
              { value: "newest", label: "Newest first" },
              { value: "oldest", label: "Oldest first" },
            ]}
          />
        </div>

        <section className="mt-3 overflow-hidden rounded-xl border border-border bg-card">
          {submissionsQuery.isLoading ? (
            <p className="p-6 text-sm text-muted-foreground">Loading submissions…</p>
          ) : submissionsQuery.isError ? (
            <div className="p-6">
              <p className="text-sm text-destructive">Could not load submissions.</p>
              <Button className="mt-3" variant="outline" onClick={() => submissionsQuery.refetch()}>
                Retry
              </Button>
            </div>
          ) : pageRows.length === 0 ? (
            <p className="p-6 text-sm text-muted-foreground">
              No registrations match your filters.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-muted/50 text-xs tracking-wide text-muted-foreground uppercase">
                  <tr>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Role</th>
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3">Location</th>
                    <th className="px-4 py-3">Interest</th>
                    <th className="px-4 py-3">Registered</th>
                  </tr>
                </thead>
                <tbody>
                  {pageRows.map((row) => (
                    <tr
                      key={row.id}
                      onClick={() => setSelected(row)}
                      className="cursor-pointer border-t border-border/60 hover:bg-muted/40"
                    >
                      <td className="px-4 py-3 font-medium text-foreground">{row.full_name}</td>
                      <td className="px-4 py-3">
                        <Badge variant="secondary">{ROLE_LABEL[row.role] ?? row.role}</Badge>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">{row.email}</td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {[row.city, row.state].filter(Boolean).join(", ") || "—"}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {row.early_join_interest}/5
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {new Date(row.created_at).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <div className="mt-4 flex items-center justify-between gap-3">
          <Button
            variant="outline"
            size="sm"
            disabled={currentPage <= 1}
            onClick={() => setPage(currentPage - 1)}
          >
            Previous
          </Button>
          <span className="text-sm text-muted-foreground">
            Page {currentPage} of {totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={currentPage >= totalPages}
            onClick={() => setPage(currentPage + 1)}
          >
            Next
          </Button>
        </div>
      </div>

      <SubmissionDetail submission={selected} onClose={() => setSelected(null)} />
    </main>
  );
}

function CenterNote({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-sm text-center text-sm text-muted-foreground">{children}</div>
    </main>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <p className="text-xs tracking-wide text-muted-foreground uppercase">{label}</p>
      <p className="mt-1 text-2xl font-bold text-foreground">{value}</p>
    </div>
  );
}

function FilterSelect({
  value,
  onChange,
  placeholder,
  options,
  allLabel,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  options: { value: string; label: string }[];
  allLabel?: string;
}) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {allLabel ? <SelectItem value="all">{allLabel}</SelectItem> : null}
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
