"use client";

import {
  EventFormState, computeTotal, displayValue, formatRs,
  interpolateTemplate, optionalRs, refreshmentSubtotal,
} from "@/lib/eventForm";
import { A4Page } from "./A4Page";
import { EditableTemplateText } from "./EditableTemplateText";

export function MemoPage({ s }: { s: EventFormState }) {
  const total = computeTotal(s);
  const refreshment = refreshmentSubtotal(s);

  return (
    <A4Page state={s}>
      <div className="docx-dept-line">
        <span>{displayValue(s.departmentPrefix)} {displayValue(s.departmentName)}</span>
        <span>{displayValue(s.submissionDateLabel)} {displayValue(s.dateOfSubmission)}</span>
      </div>

      <p className="docx-bold-centered">{displayValue(s.memoApprovalHeading)}</p>
      <p className="docx-justified">
        <EditableTemplateText template={s.memoBodyTemplate} values={{
          department: s.departmentName,
          event: s.eventProgramName,
        }} />
      </p>

      <p className="docx-line">
        {displayValue(s.eventDateLabel)} <span className="docx-fill">{displayValue(s.eventDate)}</span>{" "}
        {displayValue(s.eventTimeLabel)} <span className="docx-fill">{displayValue(s.eventTime)}</span>{" "}
        {displayValue(s.eventVenueLabel)} <span className="docx-fill">{displayValue(s.eventVenue)}</span>
      </p>

      <p className="docx-line">{displayValue(s.resourcePersonLabel)} {displayValue(s.resourcePersonName)}</p>
      <p className="docx-line">
        {displayValue(s.mobileLabel)} <span className="docx-fill">{displayValue(s.resourcePersonMobile)}</span>{" "}
        {displayValue(s.emailLabel)} <span className="docx-fill">{displayValue(s.resourcePersonEmail)}</span>
      </p>
      <div className={`docx-budget-block ${s.showBudgetDetails ? "" : "docx-budget-block-hidden"}`} aria-hidden={!s.showBudgetDetails}>
      <p className="docx-bold">{displayValue(s.budgetHeading)}</p>

      <table className="docx-budget-table">
        <colgroup>
          <col style={{ width: "8%" }} />
          <col style={{ width: "32%" }} />
          <col style={{ width: "45%" }} />
          <col style={{ width: "15%" }} />
        </colgroup>
        <thead><tr>
          <th>{displayValue(s.serialNumberHeading)}</th>
          <th>{displayValue(s.descriptionHeading)}</th>
          <th>{displayValue(s.quantityHeading)}</th>
          <th>{displayValue(s.amountHeading)}</th>
        </tr></thead>
        <tbody>
          <tr>
            <td className="center">{displayValue(s.mementoSerialNumber)}</td>
            <td>{displayValue(s.mementoDescription)}</td>
            <td></td>
            <td className="center">{optionalRs(s.mementoCost)}</td>
          </tr>
          <tr>
            <td className="center">{displayValue(s.honorariumSerialNumber)}</td>
            <td>{displayValue(s.honorariumDescription)}</td>
            <td></td>
            <td className="center">{optionalRs(s.chiefGuestHonorarium)}</td>
          </tr>
          <tr>
            <td className="center">{displayValue(s.refreshmentSerialNumber)}</td>
            <td>{displayValue(s.refreshmentDescription)}
              <ul className="docx-refresh-list">
                <li>{displayValue(s.facultyStudentDescription)}</li>
                <li>{displayValue(s.chiefGuestDescription)}</li>
              </ul>
            </td>
            <td><ul className="docx-refresh-list">
              <li>{interpolateTemplate(s.facultyStudentQuantityTemplate, { count: s.facultyStudentCount })}</li>
              <li>{interpolateTemplate(s.chiefGuestQuantityTemplate, { count: s.chiefGuestCount })}</li>
            </ul></td>
            <td className="center">{refreshment > 0 ? formatRs(refreshment) : displayValue("")}</td>
          </tr>
          <tr>
            <td className="center">{displayValue(s.miscellaneousSerialNumber)}</td>
            <td>{displayValue(s.miscellaneousDescription)}</td>
            <td></td>
            <td className="center">{optionalRs(s.miscellaneousCost)}</td>
          </tr>
          <tr className="total-row">
            <td colSpan={3}><b>{displayValue(s.totalLabel)}</b></td>
            <td className="center">{total > 0 ? formatRs(total) : displayValue("")}</td>
          </tr>
        </tbody>
      </table>
      </div>

      <div className="docx-signature-grid">
        <div><b>{displayValue(s.eventCoordinatorLabel)}</b><div className="sig-name">{displayValue(s.eventCoordinatorName)}</div></div>
        <div><b>{displayValue(s.hodLabel)}/{displayValue(s.departmentName)}</b><div className="sig-name">{displayValue(s.hodName)}</div></div>
        <div><b>{displayValue(s.directorIqacLabel)}</b><div className="sig-name">{displayValue(s.directorIQACName)}</div></div>
        <div><b>{displayValue(s.principalLabel)}</b><div className="sig-name">{displayValue(s.principalName)}</div></div>
      </div>
      <div className="docx-signature-caption">{displayValue(s.signatureCaption)}</div>
    </A4Page>
  );
}
