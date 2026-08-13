// Centralized type and default state for the Event Proposal document generator.

export interface EventFormState {
  // General Details
  departmentName: string;
  dateOfSubmission: string;
  eventProgramName: string;

  // Event Details
  eventDate: string;
  eventTime: string;
  eventVenue: string;

  // Resource Person Details
  resourcePersonName: string;
  resourcePersonMobile: string;
  resourcePersonEmail: string;

  // Budget Details
  mementoCost: string;
  chiefGuestHonorarium: string;
  facultyStudentCount: string;
  facultyStudentCostPerHead: string;
  chiefGuestCount: string;
  chiefGuestCostPerHead: string;
  miscellaneousCost: string;

  // Signatures
  eventCoordinatorName: string;
  hodName: string; // used as HoD/[Dept] in memo + circular
  directorIQACName: string;
  principalName: string;

  // Circular Section
  circularDate: string;
  objective: string;
  outcome: string;

  // Invitation Section
  invitationDate: string; // displayed as the "on [Date]" line in invitation
  invitationTime: string; // displayed as the "at [Time]" line in invitation
  eventType: string; // e.g. "orientation programme" / "seminar"
  prayerName: string;
  welcomeName: string;
  presidentialAddress: string; // hardcoded in doc, editable
  felicitation1: string; // Thiru. S.N. Thangaraju
  felicitation2: string; // Dr. V. Venkatachalam
  programCoordinatorName: string;
  programCoordinatorDesignation: string;
  voteOfThanksName: string;
}

export const defaultFormState: EventFormState = {
  // General Details
  departmentName: "ECE",
  dateOfSubmission: "30-07-2026",
  eventProgramName: "AI for Engineering Education",

  // Event Details
  eventDate: "12-08-2026",
  eventTime: "10:00 AM",
  eventVenue: "Seminar Hall, ECE Department",

  // Resource Person Details
  resourcePersonName: "Dr. K. Ramesh, Professor, IIT Madras",
  resourcePersonMobile: "9876543210",
  resourcePersonEmail: "ramesh@iitm.ac.in",

  // Budget Details
  mementoCost: "500",
  chiefGuestHonorarium: "5000",
  facultyStudentCount: "60",
  facultyStudentCostPerHead: "50",
  chiefGuestCount: "2",
  chiefGuestCostPerHead: "100",
  miscellaneousCost: "1500",

  // Signatures
  eventCoordinatorName: "",
  hodName: "",
  directorIQACName: "",
  principalName: "",

  // Circular Section
  circularDate: "30-07-2026",
  objective:
    "To familiarize faculty members and students with the recent advancements in Artificial Intelligence and its applications in engineering education, research, and industry-aligned problem solving.",
  outcome:
    "Participants will gain foundational understanding of AI tools, identify opportunities to integrate AI into their domain-specific projects, and be able to apply modern AI workflows in their academic and research activities.",

  // Invitation Section
  invitationDate: "12-08-2026",
  invitationTime: "10:00 AM",
  eventType: "orientation programme",
  prayerName: "",
  welcomeName: "",
  presidentialAddress:
    "Thiru. G. Kamalamurugan, Correspondent, Erode Sengunthar Engineering College Trust",
  felicitation1:
    "Thiru. S.N. Thangaraju, Secretary, Erode Sengunthar Engineering College Trust",
  felicitation2:
    "Dr. V. Venkatachalam, Principal, Erode Sengunthar Engineering College",
  programCoordinatorName: "",
  programCoordinatorDesignation: "Associate Professor",
  voteOfThanksName: "",
};

// Compute the total budget in Rs based on the form state.
export function computeTotal(s: EventFormState): number {
  const toNum = (v: string) => {
    const n = parseFloat(v);
    return Number.isFinite(n) ? n : 0;
  };
  const refreshmentFacultyStudent = toNum(s.facultyStudentCount) * toNum(s.facultyStudentCostPerHead);
  const refreshmentChiefGuest = toNum(s.chiefGuestCount) * toNum(s.chiefGuestCostPerHead);
  return (
    toNum(s.mementoCost) +
    toNum(s.chiefGuestHonorarium) +
    refreshmentFacultyStudent +
    refreshmentChiefGuest +
    toNum(s.miscellaneousCost)
  );
}

// Format a number as Indian Rupees (no decimals for whole numbers, two decimals otherwise).
export function formatRs(n: number): string {
  const hasFraction = Math.abs(n - Math.round(n)) > 1e-9;
  return hasFraction
    ? `Rs. ${n.toFixed(2)}`
    : `Rs. ${Math.round(n).toString()}`;
}

// Refreshment sub-total, shown inside the refreshment row quantity cell.
export function refreshmentSubtotal(s: EventFormState): number {
  const toNum = (v: string) => {
    const n = parseFloat(v);
    return Number.isFinite(n) ? n : 0;
  };
  return (
    toNum(s.facultyStudentCount) * toNum(s.facultyStudentCostPerHead) +
    toNum(s.chiefGuestCount) * toNum(s.chiefGuestCostPerHead)
  );
}
