"use client";

import { EventFormState, computeTotal, formatRs, refreshmentSubtotal } from "@/lib/eventForm";
import { A4Page } from "./A4Page";

/**
 * MemoPage — Page 1: memo to Principal with budget table.
 * Replicates the source docx (EventPropRemPages.docx) layout exactly.
 */
export function MemoPage({ s }: { s: EventFormState }) {
  const total = computeTotal(s);
  const refreshment = refreshmentSubtotal(s);

  const toNum = (v: string) => {
    const n = parseFloat(v);
    return Number.isFinite(n) ? n : 0;
  };

  return (
    <A4Page>
      {/* Section 1: Department line — left aligned, date right aligned */}
      <div className="docx-dept-line">
        <span>DEPARTMENT OF {s.departmentName || "______"}</span>
        <span>Date: {s.dateOfSubmission || " "}</span>
      </div>

      <p className="docx-bold-centered">Submitted to the Principal for Approval</p>

      <p className="docx-justified">
        The Department of <b>{s.departmentName || "[Department Name]"}</b> proposes to host{" "}
        <b>{s.eventProgramName || "[Event/Program Name]"}</b> for faculty members and students. The
        detailed budget proposal for the scheduled event is attached herewith for your kind
        consideration and approval.
      </p>

      <p className="docx-line">
        Date : <span className="docx-fill">{s.eventDate || " "}</span>{" "}
        Time : <span className="docx-fill">{s.eventTime || " "}</span>{" "}
        Venue: <span className="docx-fill">{s.eventVenue || " "}</span>
      </p>

      <p className="docx-line">Resource Person Details : {s.resourcePersonName || " "}</p>

      <p className="docx-line">
        Mobile No.: <span className="docx-fill">{s.resourcePersonMobile || " "}</span>{" "}
        Email-ID: <span className="docx-fill">{s.resourcePersonEmail || " "}</span>
      </p>

      <p className="docx-bold">Budget Details:</p>

      {/* Budget Table */}
      <table className="docx-budget-table">
        <colgroup>
          <col style={{ width: "8%" }} />
          <col style={{ width: "32%" }} />
          <col style={{ width: "45%" }} />
          <col style={{ width: "15%" }} />
        </colgroup>
        <thead>
          <tr>
            <th>S. No</th>
            <th>Description</th>
            <th>Quantity</th>
            <th>Amount (Rs)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="center">1</td>
            <td>Memento for Chief Guest</td>
            <td></td>
            <td className="center">{toNum(s.mementoCost) > 0 ? formatRs(toNum(s.mementoCost)) : ""}</td>
          </tr>
          <tr>
            <td className="center">1</td>
            <td>Chief guest honorarium</td>
            <td></td>
            <td className="center">{toNum(s.chiefGuestHonorarium) > 0 ? formatRs(toNum(s.chiefGuestHonorarium)) : "Rs. xxxxx"}</td>
          </tr>
          <tr>
            <td className="center">2</td>
            <td>
              Refreshment :
              <ul className="docx-refresh-list">
                <li>Faculty Members and Student</li>
                <li>Chief guest</li>
              </ul>
            </td>
            <td>
              <ul className="docx-refresh-list">
                <li>
                  (Faculty Members and Student Count X{" "}
                  {s.facultyStudentCount || "__________"} )
                </li>
                <li>
                  (Chief guest Count X {s.chiefGuestCount || "__________"} )
                </li>
              </ul>
            </td>
            <td className="center">
              {refreshment > 0 ? formatRs(refreshment) : "Rs. xxxxx"}
            </td>
          </tr>
          <tr>
            <td className="center">3</td>
            <td>Miscellaneous</td>
            <td></td>
            <td className="center">{toNum(s.miscellaneousCost) > 0 ? formatRs(toNum(s.miscellaneousCost)) : "Rs. xxxxx"}</td>
          </tr>
          <tr className="total-row">
            <td colSpan={3}>
              <b>Total</b>
            </td>
            <td className="center">{formatRs(total)}</td>
          </tr>
        </tbody>
      </table>

      {/* Signature grid: 4 columns */}
      <div className="docx-signature-grid">
        <div>
          <b>Event-Coordinator</b>
          {s.eventCoordinatorName && <div className="sig-name">{s.eventCoordinatorName}</div>}
        </div>
        <div>
          <b>HoD/{s.departmentName || "ECE"}</b>
          {s.hodName && <div className="sig-name">{s.hodName}</div>}
        </div>
        <div>
          <b>Director - IQAC</b>
          {s.directorIQACName && <div className="sig-name">{s.directorIQACName}</div>}
        </div>
        <div>
          <b>Principal</b>
          {s.principalName && <div className="sig-name">{s.principalName}</div>}
        </div>
      </div>
      <div className="docx-signature-caption">(Name with signature)</div>
    </A4Page>
  );
}
