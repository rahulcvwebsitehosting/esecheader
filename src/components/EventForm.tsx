"use client";

import { EventFormState } from "@/lib/eventForm";
import { computeTotal, formatRs } from "@/lib/eventForm";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";

interface EventFormProps {
  state: EventFormState;
  onChange: (patch: Partial<EventFormState>) => void;
  onReset: () => void;
}

// A small helper for consistent field rows.
function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs font-medium text-foreground/80">{label}</Label>
      <Input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-9 text-sm"
      />
    </div>
  );
}

function SectionCard({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-lg border border-border bg-card p-4 shadow-sm">
      <header className="mb-3 border-b border-border pb-2">
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        {description && (
          <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>
        )}
      </header>
      <div className="space-y-3">{children}</div>
    </section>
  );
}

export function EventForm({ state, onChange, onReset }: EventFormProps) {
  const total = computeTotal(state);

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border bg-muted/30 px-4 py-3">
        <div>
          <h2 className="text-sm font-semibold tracking-tight text-foreground">
            Event Proposal Form
          </h2>
          <p className="text-xs text-muted-foreground">
            Fill the fields — the A4 preview updates live.
          </p>
        </div>
        <button
          onClick={onReset}
          className="rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:bg-muted"
        >
          Reset
        </button>
      </div>

      {/* Scrollable form body */}
      <ScrollArea className="flex-1">
        <div className="space-y-4 p-4">
          {/* General Details */}
          <SectionCard
            title="1. General Details"
            description="Department, submission date and event name."
          >
            <Field
              label="Department Name"
              value={state.departmentName}
              onChange={(v) => onChange({ departmentName: v })}
              placeholder="e.g. ECE"
            />
            <Field
              label="Date of Submission"
              value={state.dateOfSubmission}
              onChange={(v) => onChange({ dateOfSubmission: v })}
              placeholder="e.g. 30-07-2026"
            />
            <Field
              label="Event / Program Name"
              value={state.eventProgramName}
              onChange={(v) => onChange({ eventProgramName: v })}
              placeholder="e.g. AI for Engineering Education"
            />
          </SectionCard>

          {/* Event Details */}
          <SectionCard
            title="2. Event Details"
            description="When and where the event takes place."
          >
            <div className="grid grid-cols-2 gap-3">
              <Field
                label="Event Date"
                value={state.eventDate}
                onChange={(v) => onChange({ eventDate: v })}
                placeholder="dd-mm-yyyy"
              />
              <Field
                label="Event Time"
                value={state.eventTime}
                onChange={(v) => onChange({ eventTime: v })}
                placeholder="e.g. 10:00 AM"
              />
            </div>
            <Field
              label="Event Venue"
              value={state.eventVenue}
              onChange={(v) => onChange({ eventVenue: v })}
              placeholder="e.g. Seminar Hall, ECE Department"
            />
          </SectionCard>

          {/* Resource Person */}
          <SectionCard
            title="3. Resource Person Details"
            description="Guest speaker for the event."
          >
            <Field
              label="Name"
              value={state.resourcePersonName}
              onChange={(v) => onChange({ resourcePersonName: v })}
              placeholder="Name, Designation, Organisation"
            />
            <div className="grid grid-cols-2 gap-3">
              <Field
                label="Mobile No."
                value={state.resourcePersonMobile}
                onChange={(v) => onChange({ resourcePersonMobile: v })}
                placeholder="10-digit mobile"
              />
              <Field
                label="Email-ID"
                value={state.resourcePersonEmail}
                onChange={(v) => onChange({ resourcePersonEmail: v })}
                placeholder="name@domain.com"
              />
            </div>
          </SectionCard>

          {/* Budget Details */}
          <SectionCard
            title="4. Budget Details (Rs.)"
            description="Auto-calculates the Total row in the preview."
          >
            <div className="grid grid-cols-2 gap-3">
              <Field
                label="Memento Cost (Rs.)"
                value={state.mementoCost}
                onChange={(v) => onChange({ mementoCost: v })}
                placeholder="e.g. 500"
                type="number"
              />
              <Field
                label="Chief Guest Honorarium (Rs.)"
                value={state.chiefGuestHonorarium}
                onChange={(v) => onChange({ chiefGuestHonorarium: v })}
                placeholder="e.g. 5000"
                type="number"
              />
            </div>

            <div className="rounded-md border border-dashed border-border p-3">
              <p className="mb-2 text-xs font-medium text-foreground/80">
                Refreshment — Faculty / Student
              </p>
              <div className="grid grid-cols-2 gap-3">
                <Field
                  label="Faculty + Student Count"
                  value={state.facultyStudentCount}
                  onChange={(v) => onChange({ facultyStudentCount: v })}
                  placeholder="e.g. 60"
                  type="number"
                />
                <Field
                  label="Cost per Head (Rs.)"
                  value={state.facultyStudentCostPerHead}
                  onChange={(v) => onChange({ facultyStudentCostPerHead: v })}
                  placeholder="e.g. 50"
                  type="number"
                />
              </div>
            </div>

            <div className="rounded-md border border-dashed border-border p-3">
              <p className="mb-2 text-xs font-medium text-foreground/80">
                Refreshment — Chief Guest
              </p>
              <div className="grid grid-cols-2 gap-3">
                <Field
                  label="Chief Guest Count"
                  value={state.chiefGuestCount}
                  onChange={(v) => onChange({ chiefGuestCount: v })}
                  placeholder="e.g. 2"
                  type="number"
                />
                <Field
                  label="Cost per Head (Rs.)"
                  value={state.chiefGuestCostPerHead}
                  onChange={(v) => onChange({ chiefGuestCostPerHead: v })}
                  placeholder="e.g. 100"
                  type="number"
                />
              </div>
            </div>

            <Field
              label="Miscellaneous Cost (Rs.)"
              value={state.miscellaneousCost}
              onChange={(v) => onChange({ miscellaneousCost: v })}
              placeholder="e.g. 1500"
              type="number"
            />

            <div className="flex items-center justify-between rounded-md bg-primary/5 px-3 py-2 text-sm">
              <span className="font-medium text-foreground">Total</span>
              <span className="font-semibold tabular-nums text-foreground">
                {formatRs(total)}
              </span>
            </div>
          </SectionCard>

          {/* Signatures */}
          <SectionCard
            title="5. Signatures"
            description="Names appear under the four signature labels."
          >
            <div className="grid grid-cols-2 gap-3">
              <Field
                label="Event Coordinator Name"
                value={state.eventCoordinatorName}
                onChange={(v) => onChange({ eventCoordinatorName: v })}
                placeholder="Coordinator name"
              />
              <Field
                label="HoD Name"
                value={state.hodName}
                onChange={(v) => onChange({ hodName: v })}
                placeholder="HoD name"
              />
              <Field
                label="Director - IQAC Name"
                value={state.directorIQACName}
                onChange={(v) => onChange({ directorIQACName: v })}
                placeholder="Director name"
              />
              <Field
                label="Principal Name"
                value={state.principalName}
                onChange={(v) => onChange({ principalName: v })}
                placeholder="Principal name"
              />
            </div>
          </SectionCard>

          {/* Circular Section */}
          <SectionCard
            title="6. Circular Section"
            description="Used on the second A4 page."
          >
            <Field
              label="Circular Date"
              value={state.circularDate}
              onChange={(v) => onChange({ circularDate: v })}
              placeholder="dd-mm-yyyy"
            />
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-foreground/80">
                Objective
              </Label>
              <Textarea
                value={state.objective}
                onChange={(e) => onChange({ objective: e.target.value })}
                placeholder="Objective of the programme"
                rows={4}
                className="text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-foreground/80">
                Outcome
              </Label>
              <Textarea
                value={state.outcome}
                onChange={(e) => onChange({ outcome: e.target.value })}
                placeholder="Expected outcome"
                rows={4}
                className="text-sm"
              />
            </div>
          </SectionCard>

          {/* Invitation Section */}
          <SectionCard
            title="7. Invitation Section"
            description="Used on the third A4 page."
          >
            <div className="grid grid-cols-2 gap-3">
              <Field
                label="Invitation Date"
                value={state.invitationDate}
                onChange={(v) => onChange({ invitationDate: v })}
                placeholder="dd-mm-yyyy"
              />
              <Field
                label="Invitation Time"
                value={state.invitationTime}
                onChange={(v) => onChange({ invitationTime: v })}
                placeholder="e.g. 10:00 AM"
              />
            </div>
            <Field
              label="Event Type"
              value={state.eventType}
              onChange={(v) => onChange({ eventType: v })}
              placeholder="e.g. orientation programme"
            />
            <div className="grid grid-cols-2 gap-3">
              <Field
                label="Prayer (Name)"
                value={state.prayerName}
                onChange={(v) => onChange({ prayerName: v })}
                placeholder="Prayer by"
              />
              <Field
                label="Welcome Address (Name)"
                value={state.welcomeName}
                onChange={(v) => onChange({ welcomeName: v })}
                placeholder="Welcome by"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-foreground/80">
                Presidential Address (editable, prefilled from source)
              </Label>
              <Textarea
                value={state.presidentialAddress}
                onChange={(e) => onChange({ presidentialAddress: e.target.value })}
                rows={2}
                className="text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-foreground/80">
                Félicitations — Person 1 (editable, prefilled from source)
              </Label>
              <Textarea
                value={state.felicitation1}
                onChange={(e) => onChange({ felicitation1: e.target.value })}
                rows={2}
                className="text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-foreground/80">
                Félicitations — Person 2 (editable, prefilled from source)
              </Label>
              <Textarea
                value={state.felicitation2}
                onChange={(e) => onChange({ felicitation2: e.target.value })}
                rows={2}
                className="text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field
                label="Program Coordinator (Name)"
                value={state.programCoordinatorName}
                onChange={(v) => onChange({ programCoordinatorName: v })}
                placeholder="Coordinator name"
              />
              <Field
                label="Coordinator Designation"
                value={state.programCoordinatorDesignation}
                onChange={(v) => onChange({ programCoordinatorDesignation: v })}
                placeholder="e.g. Associate Professor"
              />
            </div>
            <Field
              label="Vote of Thanks (Name)"
              value={state.voteOfThanksName}
              onChange={(v) => onChange({ voteOfThanksName: v })}
              placeholder="Vote of thanks by"
            />
          </SectionCard>

          <div className="h-4" />
        </div>
      </ScrollArea>
    </div>
  );
}
