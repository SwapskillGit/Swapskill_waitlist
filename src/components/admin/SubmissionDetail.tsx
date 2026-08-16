import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import type { AdminSubmission } from "@/lib/admin.functions";
import { getRoleConfig } from "@/lib/waitlist-config";
import type { WaitlistRole } from "@/lib/waitlist-config";

function formatValue(value: unknown) {
  if (Array.isArray(value)) return value.join(", ");
  if (value === null || value === undefined || value === "") return "—";
  return String(value);
}

function Row({ label, value }: { label: string; value: unknown }) {
  return (
    <div className="grid grid-cols-[minmax(140px,38%)_1fr] gap-3 border-b border-border/60 py-2 last:border-0">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="text-sm font-medium break-words text-foreground">{formatValue(value)}</dd>
    </div>
  );
}

export function SubmissionDetail({
  submission,
  onClose,
}: {
  submission: AdminSubmission | null;
  onClose: () => void;
}) {
  if (!submission) return null;

  const roleConfig = getRoleConfig(submission.role as WaitlistRole);
  const known = new Set(roleConfig.fields.map((f) => f.name));
  const extras = Object.keys(submission.role_details).filter((k) => !known.has(k));

  return (
    <Dialog open={Boolean(submission)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex flex-wrap items-center gap-3">
            {submission.full_name}
            <Badge variant="secondary">{roleConfig.label}</Badge>
          </DialogTitle>
        </DialogHeader>

        <section>
          <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            Contact & basics
          </h3>
          <dl className="mt-2">
            <Row label="Email" value={submission.email} />
            <Row label="Contact number" value={submission.contact_number} />
            <Row label="State" value={submission.state} />
            <Row label="City" value={submission.city} />
            <Row label="Early join interest" value={`${submission.early_join_interest} / 5`} />
            <Row label="Additional notes" value={submission.additional_notes} />
          </dl>
        </section>

        <section className="mt-4">
          <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            {roleConfig.label} details
          </h3>
          <dl className="mt-2">
            {roleConfig.fields.map((field) => (
              <Row
                key={field.name}
                label={field.label}
                value={submission.role_details[field.name]}
              />
            ))}
            {extras.map((key) => (
              <Row key={key} label={key} value={submission.role_details[key]} />
            ))}
          </dl>
        </section>

        <section className="mt-4">
          <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            Record
          </h3>
          <dl className="mt-2">
            <Row label="Submission ID" value={submission.id} />
            <Row label="Submitted" value={new Date(submission.created_at).toLocaleString()} />
            <Row label="Last updated" value={new Date(submission.updated_at).toLocaleString()} />
          </dl>
        </section>
      </DialogContent>
    </Dialog>
  );
}
