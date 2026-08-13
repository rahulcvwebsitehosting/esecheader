"use client";

import Image from "next/image";
import { displayValue, EventFormState } from "@/lib/eventForm";

/**
 * College header — replicates the header2.xml from the source docx.
 * Layout: [college logo LEFT] [centered text block] [NAAC + IIC logos RIGHT]
 */
export function CollegeHeader({ state }: { state: EventFormState }) {
  return (
    <div className="docx-header">
      {/* Top row: left logo | center text | right logos */}
      <div className="docx-header-grid">
        <div className="docx-header-logo-left">
          <Image
            src="/college/logo.jpeg"
            alt="College Logo"
            width={70}
            height={70}
            style={{ width: "20mm", height: "20mm", objectFit: "contain" }}
          />
        </div>

        <div className="docx-header-text">
          <div className="docx-college-name">{displayValue(state.collegeName)}</div>
          <div className="docx-college-sub">{displayValue(state.collegeAutonomousLine)}</div>
          <div className="docx-affiliation">
            {displayValue(state.collegeAffiliationLine1)}
            <br />
            {displayValue(state.collegeAffiliationLine2)}
            <br />
            {displayValue(state.collegeAffiliationLine3)}
          </div>
          <div className="docx-address">{displayValue(state.collegeAddress)}</div>
        </div>

        <div className="docx-header-logo-right">
          <Image
            src="/college/logo-small.jpeg"
            alt="NAAC A Grade"
            width={60}
            height={48}
            style={{ width: "18mm", height: "14mm", objectFit: "contain" }}
          />
          <Image
            src="/college/name-banner.png"
            alt="Institution's Innovation Council"
            width={80}
            height={36}
            style={{ width: "24mm", height: "11mm", objectFit: "contain", marginTop: "1mm" }}
          />
        </div>
      </div>
    </div>
  );
}

/**
 * Footer that sits at the bottom of every A4 page.
 * Replicates footer2.xml content exactly.
 */
export function PageFooter({ state }: { state: EventFormState }) {
  return (
    <div className="docx-footer">
      <span>{displayValue(state.footerDocumentNumber)}</span>
      <span>{displayValue(state.footerRevisionNumber)}</span>
      <span>{displayValue(state.footerEffectiveDate)}</span>
    </div>
  );
}
