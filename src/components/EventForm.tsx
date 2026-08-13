"use client";

import { EventFormState } from "@/lib/eventForm";
import type { ReactNode } from "react";
import { computeTotal, formatRs } from "@/lib/eventForm";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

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
  children: ReactNode;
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

type EditableKey = Exclude<keyof EventFormState, "showBudgetDetails">;

const wordingGroups: Array<{
  title: string;
  fields: Array<{ key: EditableKey; label: string; multiline?: boolean }>;
}> = [
  {
    title: "College header and footer",
    fields: [
      { key: "collegeName", label: "College Name" },
      { key: "collegeAutonomousLine", label: "Autonomous Institution Line" },
      { key: "collegeAffiliationLine1", label: "Affiliation Line 1", multiline: true },
      { key: "collegeAffiliationLine2", label: "Affiliation Line 2", multiline: true },
      { key: "collegeAffiliationLine3", label: "Affiliation Line 3", multiline: true },
      { key: "collegeAddress", label: "College Address" },
      { key: "footerDocumentNumber", label: "Footer - Document Number" },
      { key: "footerRevisionNumber", label: "Footer - Revision Number" },
      { key: "footerEffectiveDate", label: "Footer - Effective Date" },
    ],
  },
  {
    title: "Memo wording and table labels",
    fields: [
      { key: "departmentPrefix", label: "Department Prefix" },
      { key: "submissionDateLabel", label: "Submission Date Label" },
      { key: "memoApprovalHeading", label: "Approval Heading" },
      { key: "memoBodyTemplate", label: "Memo Paragraph", multiline: true },
      { key: "eventDateLabel", label: "Event Date Label" },
      { key: "eventTimeLabel", label: "Event Time Label" },
      { key: "eventVenueLabel", label: "Venue Label" },
      { key: "resourcePersonLabel", label: "Resource Person Label" },
      { key: "mobileLabel", label: "Mobile Label" },
      { key: "emailLabel", label: "Email Label" },
      { key: "budgetHeading", label: "Budget Heading" },
      { key: "serialNumberHeading", label: "Serial Number Heading" },
      { key: "descriptionHeading", label: "Description Heading" },
      { key: "quantityHeading", label: "Quantity Heading" },
      { key: "amountHeading", label: "Amount Heading" },
      { key: "mementoSerialNumber", label: "Memento Serial Number" },
      { key: "honorariumSerialNumber", label: "Honorarium Serial Number" },
      { key: "refreshmentSerialNumber", label: "Refreshment Serial Number" },
      { key: "miscellaneousSerialNumber", label: "Miscellaneous Serial Number" },
      { key: "mementoDescription", label: "Memento Row Description" },
      { key: "honorariumDescription", label: "Honorarium Row Description" },
      { key: "refreshmentDescription", label: "Refreshment Row Description" },
      { key: "facultyStudentDescription", label: "Faculty / Student Description" },
      { key: "chiefGuestDescription", label: "Chief Guest Description" },
      { key: "facultyStudentQuantityTemplate", label: "Faculty / Student Quantity Text" },
      { key: "chiefGuestQuantityTemplate", label: "Chief Guest Quantity Text" },
      { key: "miscellaneousDescription", label: "Miscellaneous Row Description" },
      { key: "totalLabel", label: "Total Label" },
      { key: "eventCoordinatorLabel", label: "Event Coordinator Label" },
      { key: "hodLabel", label: "HoD Label" },
      { key: "directorIqacLabel", label: "Director IQAC Label" },
      { key: "principalLabel", label: "Principal Label" },
      { key: "signatureCaption", label: "Signature Caption" },
    ],
  },
  {
    title: "Circular and invitation wording",
    fields: [
      { key: "circularHeading", label: "Circular Heading" },
      { key: "circularBodyTemplate", label: "Circular Paragraph", multiline: true },
      { key: "objectiveLabel", label: "Objective Label" },
      { key: "outcomeLabel", label: "Outcome Label" },
      { key: "circularSignatureCaption", label: "Circular Signature Caption" },
      { key: "invitationHeading", label: "Invitation Heading" },
      { key: "invitationBodyTemplate", label: "Invitation Paragraph", multiline: true },
      { key: "prayerLabel", label: "Prayer Label" },
      { key: "welcomeAddressLabel", label: "Welcome Address Label" },
      { key: "presidentialAddressLabel", label: "Presidential Address Label" },
      { key: "felicitationsLabel", label: "Felicitations Label" },
      { key: "programCoordinatorLabel", label: "Program Coordinator Label" },
      { key: "coordinatorAffiliationTemplate", label: "Coordinator Affiliation Line", multiline: true },
      { key: "voteOfThanksLabel", label: "Vote of Thanks Label" },
      { key: "nationalAnthemLabel", label: "National Anthem Label" },
    ],
  },
];

export function EventForm({ state, onChange, onReset }: EventFormProps) {
  const total = computeTotal(state);

  return (
    <div className="flex h-full min-h-0 flex-col">
      {/* Header */}
      <div className="flex shrink-0 items-center justify-between border-b border-border bg-muted/30 px-4 py-3">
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
      <div className="min-h-0 flex-1 overflow-y-auto">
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
              placeholder="--------"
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
            description="When and where the event takes place. Empty fields print as dashes."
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
              placeholder="Enter the event venue"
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
            description="Turn this on only when the proposal needs budget information."
          >
            <div className="flex items-center justify-between gap-4 rounded-md border border-amber-200 bg-amber-50 px-3 py-3">
              <div>
                <Label htmlFor="show-budget" className="text-sm font-semibold text-foreground">Include budget details</Label>
                <p className="mt-0.5 text-xs text-muted-foreground">When off, the PDF keeps this area blank without changing the page layout.</p>
              </div>
              <Switch
                id="show-budget"
                checked={state.showBudgetDetails}
                onCheckedChange={(checked) => onChange({ showBudgetDetails: checked })}
                aria-label="Include budget details in the PDF"
              />
            </div>

            <details className="wording-group rounded-md border border-border bg-background" open>
              <summary className="cursor-pointer select-none px-3 py-2.5 text-xs font-semibold text-foreground">
                Edit table title and content
              </summary>
              <div className="grid gap-3 border-t border-border p-3 sm:grid-cols-2">
                {wordingGroups[1].fields.slice(10, 28).map((field) => (
                  <Field
                    key={field.key}
                    label={field.label}
                    value={state[field.key] as string}
                    onChange={(value) => onChange({ [field.key]: value })}
                  />
                ))}
              </div>
            </details>

            <div className={state.showBudgetDetails ? "space-y-3" : "pointer-events-none space-y-3 opacity-45"} aria-disabled={!state.showBudgetDetails}>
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
                Presidential Address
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
                Felicitations - Person 1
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
                Felicitations - Person 2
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

          <SectionCard
            title="8. Edit PDF Wording"
            description="Every fixed text line in the PDF is editable here. Event information remains in sections 1-7."
          >
            <p className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-5 text-amber-950">
              Paragraph templates support tokens such as {"{{department}}"}, {"{{event}}"}, {"{{eventType}}"}, {"{{date}}"}, {"{{time}}"}, and {"{{designation}}"}.
            </p>
            {wordingGroups.map((group) => (
              <details key={group.title} className="wording-group rounded-md border border-border bg-background" open={group.title === "College header and footer"}>
                <summary className="cursor-pointer select-none px-3 py-2.5 text-xs font-semibold text-foreground">
                  {group.title}
                </summary>
                <div className="grid gap-3 border-t border-border p-3">
                  {group.fields.map((field) => field.multiline ? (
                    <div className="space-y-1.5" key={field.key}>
                      <Label className="text-xs font-medium text-foreground/80">{field.label}</Label>
                      <Textarea
                        value={state[field.key]}
                        onChange={(e) => onChange({ [field.key]: e.target.value })}
                        rows={3}
                        className="text-sm"
                      />
                    </div>
                  ) : (
                    <Field
                      key={field.key}
                      label={field.label}
                      value={state[field.key]}
                      onChange={(value) => onChange({ [field.key]: value })}
                    />
                  ))}
                </div>
              </details>
            ))}
          </SectionCard>

          <div className="h-4" />
        </div>
      </div>
    </div>
  );
}
