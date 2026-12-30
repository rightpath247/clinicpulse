export type UserStatus = "Active" | "Pending invite" | "Deactivated" | "Locked" | "Suspended";

const teamValues = [
  "Primary Care",
  "Cardiology",
  "Pediatrics",
  "Internal Medicine",
  "Orthopedics",
  "Patient Access",
  "Revenue Cycle",
  "Administration",
] as const;

export type UserTeam = (typeof teamValues)[number];

export type UserRow = {
  email: string;
  joinedDate: string;
  lastActive: number;
  name: string;
  role: string;
  status: UserStatus;
  team: UserTeam;
  workspace: string[];
};

export const users: UserRow[] = [
  {
    name: "Dr. Maya Patel",
    email: "m.patel@clinicpulse.org",
    role: "Doctor",
    status: "Active",
    team: "Primary Care",
    workspace: ["ClinicPulse Main", "Clinical Workspace"],
    joinedDate: "18 Mar 2022, 8:30 AM",
    lastActive: 0,
  },
  {
    name: "Elena Morales",
    email: "e.morales@clinicpulse.org",
    role: "Admin",
    status: "Active",
    team: "Administration",
    workspace: ["ClinicPulse Main", "Revenue Cycle"],
    joinedDate: "04 Jan 2022, 9:00 AM",
    lastActive: 4,
  },
  {
    name: "Dr. Julian Brooks",
    email: "j.brooks@clinicpulse.org",
    role: "Doctor",
    status: "Active",
    team: "Cardiology",
    workspace: ["ClinicPulse Main", "Clinical Workspace"],
    joinedDate: "12 May 2023, 8:45 AM",
    lastActive: 11,
  },
  {
    name: "Dr. Elena Alvarez",
    email: "e.alvarez@clinicpulse.org",
    role: "Doctor",
    status: "Active",
    team: "Internal Medicine",
    workspace: ["ClinicPulse Main", "Clinical Workspace"],
    joinedDate: "20 Feb 2023, 9:15 AM",
    lastActive: 28,
  },
  {
    name: "Dr. Priya Raman",
    email: "p.raman@clinicpulse.org",
    role: "Doctor",
    status: "Active",
    team: "Pediatrics",
    workspace: ["ClinicPulse Main", "Clinical Workspace"],
    joinedDate: "09 Sep 2023, 8:00 AM",
    lastActive: 16,
  },
  {
    name: "Dr. David Nguyen",
    email: "d.nguyen@clinicpulse.org",
    role: "Doctor",
    status: "Active",
    team: "Orthopedics",
    workspace: ["ClinicPulse Main", "Clinical Workspace"],
    joinedDate: "14 Jul 2023, 9:30 AM",
    lastActive: 120,
  },
  {
    name: "Kayla Reyes, RN",
    email: "k.reyes@clinicpulse.org",
    role: "Nurse",
    status: "Active",
    team: "Internal Medicine",
    workspace: ["ClinicPulse Main", "Triage Board"],
    joinedDate: "02 Nov 2022, 7:00 AM",
    lastActive: 2,
  },
  {
    name: "Marcus Chen, RN",
    email: "m.chen@clinicpulse.org",
    role: "Nurse",
    status: "Active",
    team: "Primary Care",
    workspace: ["ClinicPulse Main", "Triage Board"],
    joinedDate: "15 Apr 2023, 7:00 AM",
    lastActive: 7,
  },
  {
    name: "Hannah Brooks, RN",
    email: "h.brooks@clinicpulse.org",
    role: "Nurse",
    status: "Active",
    team: "Cardiology",
    workspace: ["ClinicPulse Main", "Patient Monitoring"],
    joinedDate: "22 Aug 2023, 8:00 AM",
    lastActive: 42,
  },
  {
    name: "Jordan Ellis",
    email: "j.ellis@clinicpulse.org",
    role: "Front Desk",
    status: "Active",
    team: "Patient Access",
    workspace: ["ClinicPulse Main", "Scheduling"],
    joinedDate: "08 Jun 2023, 7:30 AM",
    lastActive: 1,
  },
  {
    name: "Tessa Morgan",
    email: "t.morgan@clinicpulse.org",
    role: "Front Desk",
    status: "Active",
    team: "Patient Access",
    workspace: ["ClinicPulse Main", "Scheduling"],
    joinedDate: "19 Jan 2024, 8:00 AM",
    lastActive: 9,
  },
  {
    name: "Samuel Osei",
    email: "s.osei@clinicpulse.org",
    role: "Billing",
    status: "Active",
    team: "Revenue Cycle",
    workspace: ["Revenue Cycle", "Claims & Invoices"],
    joinedDate: "11 Mar 2024, 8:30 AM",
    lastActive: 18,
  },
  {
    name: "Claire Lin",
    email: "c.lin@clinicpulse.org",
    role: "Billing",
    status: "Pending invite",
    team: "Revenue Cycle",
    workspace: ["Revenue Cycle"],
    joinedDate: "28 Dec 2026, 10:15 AM",
    lastActive: 90 * 24 * 60,
  },
  {
    name: "Noah Becker",
    email: "n.becker@clinicpulse.org",
    role: "Nurse",
    status: "Deactivated",
    team: "Pediatrics",
    workspace: ["ClinicPulse Main"],
    joinedDate: "05 Feb 2022, 8:00 AM",
    lastActive: 30 * 24 * 60,
  },
];

export const filters = {
  role: ["All", "Admin", "Doctor", "Nurse", "Billing", "Front Desk"],
  team: ["All", ...teamValues],
  status: ["All", "Active", "Pending invite", "Deactivated", "Locked", "Suspended"],
  workspace: ["All", "ClinicPulse Main", "Clinical Workspace", "Triage Board", "Patient Monitoring", "Scheduling", "Revenue Cycle", "Claims & Invoices"],
};

export const statusMeta: Record<UserStatus, { badgeClass: string; dotClass: string }> = {
  Active: {
    badgeClass: "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    dotClass: "bg-emerald-500",
  },
  "Pending invite": {
    badgeClass: "border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400",
    dotClass: "bg-amber-500",
  },
  Deactivated: {
    badgeClass: "border-border bg-muted/50 text-muted-foreground",
    dotClass: "bg-muted-foreground",
  },
  Locked: {
    badgeClass: "border-destructive/20 bg-destructive/10 text-destructive",
    dotClass: "bg-destructive",
  },
  Suspended: {
    badgeClass: "border-orange-500/20 bg-orange-500/10 text-orange-600 dark:text-orange-400",
    dotClass: "bg-orange-500",
  },
};
