// Centralized editable content and blank event state for the document generator.

export interface EventFormState {
  showBudgetDetails: boolean;
  departmentName: string;
  dateOfSubmission: string;
  eventProgramName: string;
  eventDate: string;
  eventTime: string;
  eventVenue: string;
  resourcePersonName: string;
  resourcePersonMobile: string;
  resourcePersonEmail: string;
  mementoCost: string;
  chiefGuestHonorarium: string;
  facultyStudentCount: string;
  facultyStudentCostPerHead: string;
  chiefGuestCount: string;
  chiefGuestCostPerHead: string;
  miscellaneousCost: string;
  eventCoordinatorName: string;
  hodName: string;
  directorIQACName: string;
  principalName: string;
  circularDate: string;
  objective: string;
  outcome: string;
  invitationDate: string;
  invitationTime: string;
  eventType: string;
  prayerName: string;
  welcomeName: string;
  presidentialAddress: string;
  felicitation1: string;
  felicitation2: string;
  programCoordinatorName: string;
  programCoordinatorDesignation: string;
  voteOfThanksName: string;
  collegeName: string;
  collegeAutonomousLine: string;
  collegeAffiliationLine1: string;
  collegeAffiliationLine2: string;
  collegeAffiliationLine3: string;
  collegeAddress: string;
  footerDocumentNumber: string;
  footerRevisionNumber: string;
  footerEffectiveDate: string;
  departmentPrefix: string;
  submissionDateLabel: string;
  memoApprovalHeading: string;
  memoBodyTemplate: string;
  eventDateLabel: string;
  eventTimeLabel: string;
  eventVenueLabel: string;
  resourcePersonLabel: string;
  mobileLabel: string;
  emailLabel: string;
  budgetHeading: string;
  serialNumberHeading: string;
  descriptionHeading: string;
  quantityHeading: string;
  amountHeading: string;
  mementoSerialNumber: string;
  honorariumSerialNumber: string;
  refreshmentSerialNumber: string;
  miscellaneousSerialNumber: string;
  mementoDescription: string;
  honorariumDescription: string;
  refreshmentDescription: string;
  facultyStudentDescription: string;
  chiefGuestDescription: string;
  facultyStudentQuantityTemplate: string;
  chiefGuestQuantityTemplate: string;
  miscellaneousDescription: string;
  totalLabel: string;
  eventCoordinatorLabel: string;
  hodLabel: string;
  directorIqacLabel: string;
  principalLabel: string;
  signatureCaption: string;
  circularHeading: string;
  circularBodyTemplate: string;
  objectiveLabel: string;
  outcomeLabel: string;
  circularSignatureCaption: string;
  invitationHeading: string;
  invitationBodyTemplate: string;
  prayerLabel: string;
  welcomeAddressLabel: string;
  presidentialAddressLabel: string;
  felicitationsLabel: string;
  programCoordinatorLabel: string;
  coordinatorAffiliationTemplate: string;
  voteOfThanksLabel: string;
  nationalAnthemLabel: string;
}

export const DASH_PLACEHOLDER = "--------";

export const defaultFormState: EventFormState = {
  showBudgetDetails: false,
  // Event-specific information intentionally starts blank.
  departmentName: "",
  dateOfSubmission: "",
  eventProgramName: "",
  eventDate: "",
  eventTime: "",
  eventVenue: "",
  resourcePersonName: "",
  resourcePersonMobile: "",
  resourcePersonEmail: "",
  mementoCost: "",
  chiefGuestHonorarium: "",
  facultyStudentCount: "",
  facultyStudentCostPerHead: "",
  chiefGuestCount: "",
  chiefGuestCostPerHead: "",
  miscellaneousCost: "",
  eventCoordinatorName: "",
  hodName: "",
  directorIQACName: "",
  principalName: "",
  circularDate: "",
  objective: "",
  outcome: "",
  invitationDate: "",
  invitationTime: "",
  eventType: "",
  prayerName: "",
  welcomeName: "",
  presidentialAddress: "",
  felicitation1: "",
  felicitation2: "",
  programCoordinatorName: "",
  programCoordinatorDesignation: "",
  voteOfThanksName: "",

  // The existing PDF template wording remains unchanged, but is now editable.
  collegeName: "ERODE SENGUNTHAR ENGINEERING COLLEGE",
  collegeAutonomousLine: "(An Autonomous Institution)",
  collegeAffiliationLine1: "Approved by AICTE, New Delhi, Permanently Affiliated to Anna University- Chennai,",
  collegeAffiliationLine2: "Accredited by National Board of Accreditation (NBA), New Delhi &",
  collegeAffiliationLine3: "National Assessment and Accreditation Council (NAAC), Bangalore with 'A' Grade",
  collegeAddress: "PERUNDURAI -638 057, TAMILNADU, INDIA.",
  footerDocumentNumber: "Doc No.: ESEC/IQAC/37",
  footerRevisionNumber: "Revision No.: 02",
  footerEffectiveDate: "Effective Date:30-07-2026",
  departmentPrefix: "DEPARTMENT OF",
  submissionDateLabel: "Date:",
  memoApprovalHeading: "Submitted to the Principal for Approval",
  memoBodyTemplate: "The Department of {{department}} proposes to host {{event}} for faculty members and students. The detailed budget proposal for the scheduled event is attached herewith for your kind consideration and approval.",
  eventDateLabel: "Date :",
  eventTimeLabel: "Time :",
  eventVenueLabel: "Venue:",
  resourcePersonLabel: "Resource Person Details :",
  mobileLabel: "Mobile No.:",
  emailLabel: "Email-ID:",
  budgetHeading: "Budget Details:",
  serialNumberHeading: "S. No",
  descriptionHeading: "Description",
  quantityHeading: "Quantity",
  amountHeading: "Amount (Rs)",
  mementoSerialNumber: "1",
  honorariumSerialNumber: "1",
  refreshmentSerialNumber: "2",
  miscellaneousSerialNumber: "3",
  mementoDescription: "Memento for Chief Guest",
  honorariumDescription: "Chief guest honorarium",
  refreshmentDescription: "Refreshment :",
  facultyStudentDescription: "Faculty Members and Student",
  chiefGuestDescription: "Chief guest",
  facultyStudentQuantityTemplate: "(Faculty Members and Student Count X {{count}} )",
  chiefGuestQuantityTemplate: "(Chief guest Count X {{count}} )",
  miscellaneousDescription: "Miscellaneous",
  totalLabel: "Total",
  eventCoordinatorLabel: "Event-Coordinator",
  hodLabel: "HoD",
  directorIqacLabel: "Director - IQAC",
  principalLabel: "Principal",
  signatureCaption: "(Name with signature)",
  circularHeading: "CIRCULAR",
  circularBodyTemplate: "The Department of {{department}} is organizing a {{eventType}} titled {{event}} for faculty members and students. All interested faculty members and students are cordially invited to participate in this session",
  objectiveLabel: "Objective",
  outcomeLabel: "Outcome",
  circularSignatureCaption: "(Name with Designation)   (Sign with Seal)",
  invitationHeading: "INVITATION",
  invitationBodyTemplate: "Cordially invite you to the {{eventType}} titled {{event}} on {{date}} at {{time}}",
  prayerLabel: "Prayer",
  welcomeAddressLabel: "Welcome Address",
  presidentialAddressLabel: "Presidential Address",
  felicitationsLabel: "Felicitations",
  programCoordinatorLabel: "Program Coordinator",
  coordinatorAffiliationTemplate: "{{designation}}, Department of {{department}}, Erode Sengunthar Engineering College",
  voteOfThanksLabel: "Vote of Thanks",
  nationalAnthemLabel: "National Anthem",
};

export function displayValue(value: string): string {
  return value.trim() || DASH_PLACEHOLDER;
}

export function interpolateTemplate(template: string, values: Record<string, string>): string {
  return Object.entries(values).reduce(
    (result, [key, value]) => result.replaceAll(`{{${key}}}`, displayValue(value)),
    template,
  );
}

const toNum = (value: string) => {
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : 0;
};

export function computeTotal(s: EventFormState): number {
  return toNum(s.mementoCost) + toNum(s.chiefGuestHonorarium) +
    toNum(s.facultyStudentCount) * toNum(s.facultyStudentCostPerHead) +
    toNum(s.chiefGuestCount) * toNum(s.chiefGuestCostPerHead) + toNum(s.miscellaneousCost);
}

export function formatRs(n: number): string {
  const hasFraction = Math.abs(n - Math.round(n)) > 1e-9;
  return hasFraction ? `Rs. ${n.toFixed(2)}` : `Rs. ${Math.round(n)}`;
}

export function optionalRs(value: string): string {
  return value.trim() ? formatRs(toNum(value)) : DASH_PLACEHOLDER;
}

export function refreshmentSubtotal(s: EventFormState): number {
  return toNum(s.facultyStudentCount) * toNum(s.facultyStudentCostPerHead) +
    toNum(s.chiefGuestCount) * toNum(s.chiefGuestCostPerHead);
}
