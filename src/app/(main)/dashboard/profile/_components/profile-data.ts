interface PersonReference {
  name: string;
  role: string;
  initials: string;
}

export interface ProfileDocument {
  id: string;
  name: string;
  category: string;
  updatedAt: string;
  status: "Signed" | "Current";
  isRestricted: boolean;
}

export interface ProfileRecord {
  name: string;
  preferredName: string;
  legalName: string;
  pronouns: string;
  initials: string;
  avatar: string;
  engagementStatus: "Active";
  jobTitle: string;
  jobLevel: string;
  department: string;
  team: string;
  currentProject: string;
  workEmail: string;
  personalEmail: string;
  workPhone: string;
  workplace: string;
  timeZone: string;
  contractorId: string;
  startDate: string;
  engagementLength: string;
  employmentType: string;
  weeklyHours: string;
  schedule: string;
  contractingEntity: string;
  noticePeriod: string;
  dateOfBirth: string;
  address: string;
  emergencyContact: string;
  emergencyPhone: string;
  manager: PersonReference;
  bio: string;
  leavePolicy: string;
  annualLeaveAllowance: string;
  remainingLeave: string;
  carriedOverLeave: string;
  usedLeave: string;
  scheduledLeave: string;
  pendingLeaveRequests: string;
  leaveYear: string;
  nextLeave: string;
  lastWorkingDay: string;
  updatedBy: string;
  updatedAt: string;
  documents: ProfileDocument[];
}

export const profile: ProfileRecord = {
  name: "Dr. Maya Patel",
  preferredName: "Maya",
  legalName: "Maya Patel, MD",
  pronouns: "She / her",
  initials: "MP",
  avatar: "",
  engagementStatus: "Active",
  jobTitle: "Chief Medical Officer · Doctor",
  jobLevel: "Attending Physician",
  department: "Primary Care",
  team: "Clinical Leadership",
  currentProject: "ClinicPulse Quality & Safety Program",
  workEmail: "m.patel@clinicpulse.org",
  personalEmail: "maya.patel.md@example.org",
  workPhone: "(555) 200-4401",
  workplace: "ClinicPulse Main · Wing A",
  timeZone: "PST (UTC-8)",
  contractorId: "NPI-1827364510",
  startDate: "March 18, 2022",
  engagementLength: "4 years, 9 months",
  employmentType: "Full-time Physician",
  weeklyHours: "40 hours",
  schedule: "Monday–Friday · 8:00 AM–4:30 PM",
  contractingEntity: "ClinicPulse Outpatient Health",
  noticePeriod: "60 days",
  dateOfBirth: "May 14, 1984",
  address: "742 Cedar Hills Blvd, Portland, OR 97205",
  emergencyContact: "Rohan Patel · Spouse",
  emergencyPhone: "(555) 200-4499",
  manager: {
    name: "Elena Morales",
    role: "Clinic Administrator (Admin)",
    initials: "EM",
  },
  bio: "Dr. Maya Patel is a board-certified Family Medicine physician serving as Chief Medical Officer at ClinicPulse. She oversees outpatient care quality, preventive screening protocols, clinical documentation standards, and interdisciplinary coordination across Primary Care, Cardiology, Pediatrics, Internal Medicine, and Orthopedics.",
  leavePolicy: "Physician CME & PTO allowance",
  annualLeaveAllowance: "28 days",
  remainingLeave: "19 days",
  carriedOverLeave: "2 days",
  usedLeave: "9 days",
  scheduledLeave: "4 days",
  pendingLeaveRequests: "0",
  leaveYear: "January 1–December 31, 2026",
  nextLeave: "January 18–21, 2027",
  lastWorkingDay: "Active",
  updatedBy: "Dr. Maya Patel",
  updatedAt: "December 28, 2026",
  documents: [
    {
      id: "doc-1",
      name: "State Medical Board License (OR-MD-48219)",
      category: "Credential",
      updatedAt: "Jun 30, 2026",
      status: "Current",
      isRestricted: false,
    },
    {
      id: "doc-2",
      name: "DEA Controlled Substance Registration",
      category: "Compliance",
      updatedAt: "Jan 15, 2026",
      status: "Current",
      isRestricted: true,
    },
    {
      id: "doc-3",
      name: "HIPAA Privacy & Security Acknowledgement",
      category: "Policy",
      updatedAt: "Jan 8, 2026",
      status: "Signed",
      isRestricted: false,
    },
  ],
};
