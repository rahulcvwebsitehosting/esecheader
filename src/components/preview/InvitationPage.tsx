"use client";

import { EventFormState } from "@/lib/eventForm";
import { A4Page } from "./A4Page";

/**
 * InvitationPage — Page 3: formal invitation.
 */
export function InvitationPage({ s }: { s: EventFormState }) {
  return (
    <A4Page>
      <div className="docx-centered-bold" style={{ marginBottom: "4mm" }}>
        INVITATION
      </div>

      <div className="docx-dept-line">
        <span>DEPARTMENT OF {s.departmentName || "______"}</span>
        <span>&nbsp;</span>
      </div>

      <p className="docx-justified" style={{ marginTop: "5mm" }}>
        Cordially invite you to the <b>{s.eventType || "orientation programme"}</b> titled{" "}
        <b>{s.eventProgramName || "[Event/Program Name]"}</b> on{" "}
        <b>{s.invitationDate || "[Date]"}</b> at <b>{s.invitationTime || "[Time]"}</b>
      </p>

      <div className="docx-invitation-list" style={{ marginTop: "5mm" }}>
        <div className="docx-invite-row">
          <span className="docx-invite-label">Prayer</span>
          <span>: {s.prayerName || " "}</span>
        </div>
        <div className="docx-invite-row">
          <span className="docx-invite-label">Welcome Address</span>
          <span>: {s.welcomeName || " "}</span>
        </div>
        <div className="docx-invite-row">
          <span className="docx-invite-label">Presidential Address</span>
          <span>: {s.presidentialAddress || " "}</span>
        </div>
        <div className="docx-invite-row docx-invite-row-multiline">
          <span className="docx-invite-label">Félicitations</span>
          <span>
            : {s.felicitation1 || " "}
            <br />
            &nbsp;&nbsp;&nbsp;{s.felicitation2 || " "}
          </span>
        </div>
        <div className="docx-invite-row">
          <span className="docx-invite-label">Program Coordinator</span>
          <span>
            : {s.programCoordinatorName || " "}
            <br />
            &nbsp;&nbsp;&nbsp;{s.programCoordinatorDesignation || " "}, Department of{" "}
            {s.departmentName || "____"}, Erode Sengunthar Engineering College
          </span>
        </div>
        <div className="docx-invite-row">
          <span className="docx-invite-label">Vote of Thanks</span>
          <span>: {s.voteOfThanksName || " "}</span>
        </div>
      </div>

      <p className="docx-bold-centered" style={{ marginTop: "8mm" }}>
        National Anthem
      </p>
    </A4Page>
  );
}
