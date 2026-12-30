export type Role = {
  role: string;
  group: string;
  accessLevel: string;
  users: number;
  permissionSets: string[];
  lastReview: string;
  owner: string;
  status: "Active" | "Needs review";
};

export const roles: Role[] = [
  {
    role: "Admin",
    group: "Core clinic roles",
    accessLevel: "Full",
    users: 2,
    permissionSets: ["Patients", "Scheduling", "Clinical", "Billing", "Staff & Roles", "Systems", "Audit Logs"],
    lastReview: "Dec 1, 2026",
    owner: "Elena Morales",
    status: "Active",
  },
  {
    role: "Doctor",
    group: "Core clinic roles",
    accessLevel: "Clinical Full",
    users: 5,
    permissionSets: ["Patients", "Clinical Workspace", "Labs", "Prescriptions", "SOAP Notes", "Referrals", "Monitoring"],
    lastReview: "Nov 18, 2026",
    owner: "Dr. Maya Patel",
    status: "Active",
  },
  {
    role: "Nurse",
    group: "Core clinic roles",
    accessLevel: "Clinical Scoped",
    users: 4,
    permissionSets: ["Patients", "Triage Board", "Vitals", "Patient Monitoring", "Clinical Tasks", "Bed Map"],
    lastReview: "Nov 22, 2026",
    owner: "Dr. Maya Patel",
    status: "Active",
  },
  {
    role: "Billing",
    group: "Core clinic roles",
    accessLevel: "Financial Scoped",
    users: 2,
    permissionSets: ["Revenue Cycle", "Claims & Invoices", "Patient Statements", "Insurance", "Exports"],
    lastReview: "Oct 15, 2026",
    owner: "Elena Morales",
    status: "Needs review",
  },
  {
    role: "Front Desk",
    group: "Core clinic roles",
    accessLevel: "Operations Scoped",
    users: 2,
    permissionSets: ["Appointments", "Daily Queue", "Waitlist", "Patient Registration", "Referrals Inbox"],
    lastReview: "Dec 10, 2026",
    owner: "Elena Morales",
    status: "Active",
  },
];
