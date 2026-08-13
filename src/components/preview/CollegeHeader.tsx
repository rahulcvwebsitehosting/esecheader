"use client";

import Image from "next/image";

/**
 * College header — replicates the header2.xml from the source docx.
 * Layout: [college logo LEFT] [centered text block] [NAAC + IIC logos RIGHT]
 */
export function CollegeHeader() {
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
          <div className="docx-college-name">ERODE SENGUNTHAR ENGINEERING COLLEGE</div>
          <div className="docx-college-sub">(An Autonomous Institution)</div>
          <div className="docx-affiliation">
            Approved by AICTE, New Delhi, Permanently Affiliated to Anna University- Chennai,
            <br />
            Accredited by National Board of Accreditation (NBA), New Delhi &amp;
            <br />
            National Assessment and Accreditation Council (NAAC), Bangalore with &lsquo;A&rsquo; Grade
          </div>
          <div className="docx-address">PERUNDURAI -638 057, TAMILNADU, INDIA.</div>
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
export function PageFooter() {
  return (
    <div className="docx-footer">
      <span>Doc No.: ESEC/IQAC/37</span>
      <span>Revision No.: 02</span>
      <span>Effective Date:30-07-2026</span>
    </div>
  );
}
