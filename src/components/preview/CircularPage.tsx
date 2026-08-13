"use client";

import { EventFormState } from "@/lib/eventForm";
import { A4Page } from "./A4Page";

/**
 * CircularPage — Page 2: Circular for the event.
 */
export function CircularPage({ s }: { s: EventFormState }) {
  return (
    <A4Page>
      <div className="docx-centered-bold" style={{ marginBottom: "4mm" }}>
        CIRCULAR
      </div>

      {/* Department line — left aligned, date right aligned */}
      <div className="docx-dept-line">
        <span>DEPARTMENT OF {s.departmentName || "______"}</span>
        <span>Date: {s.circularDate || " "}</span>
      </div>

      <p className="docx-justified" style={{ marginTop: "3mm" }}>
        The Department of <b>{s.departmentName || "[Department Name]"}</b> is organizing an
        orientation programme titled <b>{s.eventProgramName || "[Event/Program Name]"}</b> for
        faculty members and students. All interested faculty members and students are cordially
        invited to participate in this session
      </p>

      <div className="docx-plain-list" style={{ marginTop: "3mm" }}>
        <p className="docx-line">Date: {s.eventDate || " "}</p>
        <p className="docx-line">Time: {s.eventTime || " "}</p>
        <p className="docx-line">Venue: {s.eventVenue || " "}</p>
        <p className="docx-line">Resource Person Details : {s.resourcePersonName || " "}</p>
      </div>

      <p className="docx-justified" style={{ marginTop: "3mm" }}>
        <b>Objective</b> : {s.objective || " "}
      </p>

      <p className="docx-justified" style={{ marginTop: "3mm" }}>
        <b>Outcome</b> : {s.outcome || " "}
      </p>

      {/* Signature grid: 2 columns */}
      <div
        className="docx-signature-grid docx-signature-grid-2"
        style={{ marginTop: "14mm" }}
      >
        <div>
          <b>Event-Coordinator</b>
          {s.eventCoordinatorName && <div className="sig-name">{s.eventCoordinatorName}</div>}
        </div>
        <div>
          <b>HoD / {s.departmentName || "ECE"}</b>
          {s.hodName && <div className="sig-name">{s.hodName}</div>}
        </div>
      </div>
      <div className="docx-signature-caption docx-signature-grid-2-caption">
        (Name with Designation)&nbsp;&nbsp;&nbsp;(Sign with Seal)
      </div>
    </A4Page>
  );
}
