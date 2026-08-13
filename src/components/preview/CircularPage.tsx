"use client";

import { displayValue, EventFormState } from "@/lib/eventForm";
import { A4Page } from "./A4Page";
import { EditableTemplateText } from "./EditableTemplateText";

export function CircularPage({ s }: { s: EventFormState }) {
  return (
    <A4Page state={s}>
      <div className="docx-centered-bold" style={{ marginBottom: "4mm" }}>{displayValue(s.circularHeading)}</div>
      <div className="docx-dept-line">
        <span>{displayValue(s.departmentPrefix)} {displayValue(s.departmentName)}</span>
        <span>{displayValue(s.submissionDateLabel)} {displayValue(s.circularDate)}</span>
      </div>
      <p className="docx-justified" style={{ marginTop: "3mm" }}>
        <EditableTemplateText template={s.circularBodyTemplate} values={{
          department: s.departmentName,
          eventType: s.eventType,
          event: s.eventProgramName,
        }} />
      </p>
      <div className="docx-plain-list" style={{ marginTop: "3mm" }}>
        <p className="docx-line">{displayValue(s.eventDateLabel)} {displayValue(s.eventDate)}</p>
        <p className="docx-line">{displayValue(s.eventTimeLabel)} {displayValue(s.eventTime)}</p>
        <p className="docx-line">{displayValue(s.eventVenueLabel)} {displayValue(s.eventVenue)}</p>
        <p className="docx-line">{displayValue(s.resourcePersonLabel)} {displayValue(s.resourcePersonName)}</p>
      </div>
      <p className="docx-justified" style={{ marginTop: "3mm" }}><b>{displayValue(s.objectiveLabel)}</b> : {displayValue(s.objective)}</p>
      <p className="docx-justified" style={{ marginTop: "3mm" }}><b>{displayValue(s.outcomeLabel)}</b> : {displayValue(s.outcome)}</p>
      <div className="docx-signature-grid docx-signature-grid-2" style={{ marginTop: "14mm" }}>
        <div><b>{displayValue(s.eventCoordinatorLabel)}</b><div className="sig-name">{displayValue(s.eventCoordinatorName)}</div></div>
        <div><b>{displayValue(s.hodLabel)} / {displayValue(s.departmentName)}</b><div className="sig-name">{displayValue(s.hodName)}</div></div>
      </div>
      <div className="docx-signature-caption docx-signature-grid-2-caption">{displayValue(s.circularSignatureCaption)}</div>
    </A4Page>
  );
}
