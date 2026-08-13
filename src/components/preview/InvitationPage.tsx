"use client";

import { displayValue, EventFormState, interpolateTemplate } from "@/lib/eventForm";
import { A4Page } from "./A4Page";
import { EditableTemplateText } from "./EditableTemplateText";

export function InvitationPage({ s }: { s: EventFormState }) {
  return (
    <A4Page state={s}>
      <div className="docx-centered-bold" style={{ marginBottom: "4mm" }}>{displayValue(s.invitationHeading)}</div>
      <div className="docx-dept-line"><span>{displayValue(s.departmentPrefix)} {displayValue(s.departmentName)}</span><span>&nbsp;</span></div>
      <p className="docx-justified" style={{ marginTop: "5mm" }}>
        <EditableTemplateText template={s.invitationBodyTemplate} values={{
          eventType: s.eventType, event: s.eventProgramName,
          date: s.invitationDate, time: s.invitationTime,
        }} />
      </p>
      <div className="docx-invitation-list" style={{ marginTop: "5mm" }}>
        <div className="docx-invite-row"><span className="docx-invite-label">{displayValue(s.prayerLabel)}</span><span>: {displayValue(s.prayerName)}</span></div>
        <div className="docx-invite-row"><span className="docx-invite-label">{displayValue(s.welcomeAddressLabel)}</span><span>: {displayValue(s.welcomeName)}</span></div>
        <div className="docx-invite-row"><span className="docx-invite-label">{displayValue(s.presidentialAddressLabel)}</span><span>: {displayValue(s.presidentialAddress)}</span></div>
        <div className="docx-invite-row docx-invite-row-multiline">
          <span className="docx-invite-label">{displayValue(s.felicitationsLabel)}</span>
          <span>: {displayValue(s.felicitation1)}<br />&nbsp;&nbsp;&nbsp;{displayValue(s.felicitation2)}</span>
        </div>
        <div className="docx-invite-row">
          <span className="docx-invite-label">{displayValue(s.programCoordinatorLabel)}</span>
          <span>: {displayValue(s.programCoordinatorName)}<br />&nbsp;&nbsp;&nbsp;{interpolateTemplate(s.coordinatorAffiliationTemplate, { designation: s.programCoordinatorDesignation, department: s.departmentName })}</span>
        </div>
        <div className="docx-invite-row"><span className="docx-invite-label">{displayValue(s.voteOfThanksLabel)}</span><span>: {displayValue(s.voteOfThanksName)}</span></div>
      </div>
      <p className="docx-bold-centered" style={{ marginTop: "8mm" }}>{displayValue(s.nationalAnthemLabel)}</p>
    </A4Page>
  );
}
