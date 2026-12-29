import type { screenGroups } from "@/app/(external)/_components/screens/screen-groups";

type ScreenPath = (typeof screenGroups)[number]["screens"][number]["href"];

type Guide = {
  title: string;
  description: string;
  sampleData?: string;
};

export const screenGuides: Record<string, Guide | undefined> = {
  "/dashboard/default": {
    title: "Clinic overview",
    description: "Track clinic collections, patient intakes, visit volume, and recent registrations.",
    sampleData: "@/data/patients.ts",
  },
  "/dashboard/patients": {
    title: "Patient registry",
    description: "Search patient records, track registrations, and review full clinical profiles.",
    sampleData: "@/data/patients.ts",
  },
  "/dashboard/finance": {
    title: "Revenue cycle",
    description: "Compare collections and expenses, and track upcoming payments.",
  },
  "/dashboard/analytics": {
    title: "Clinic analytics",
    description: "Review operational metrics, trends, and patient engagement.",
  },
  "/dashboard/productivity": {
    title: "Daily queue",
    description: "Track daily check-ins, front-desk tasks, and clinic goals.",
  },
  "/dashboard/infrastructure": {
    title: "Clinic systems",
    description: "Compare uptime and resource usage across clinic systems.",
    sampleData: "_components/infrastructure-data.ts",
  },
  "/dashboard/file-manager": {
    title: "Medical records",
    description: "Browse patient documents, lab reports, and consent forms.",
    sampleData: "_components/data.ts",
  },
  "/dashboard/patient-monitoring": {
    title: "Patient monitoring",
    description: "Explore simulated vital signs, ECG waveforms, and patient alerts.",
    sampleData: "_components/data.ts",
  },
  "/dashboard/hr": {
    title: "Staff directory",
    description: "Review provider attendance, overtime, and hiring progress.",
    sampleData: "_components/data.ts",
  },
  "/mail": {
    title: "Referral inbox",
    description: "Review referrals and clinical messages.",
    sampleData: "_components/data.tsx",
  },
  "/chat": {
    title: "Care team chat",
    description: "Message care team members and coordinate patient handoffs.",
    sampleData: "_components/data.ts",
  },
  "/dashboard/calendar": {
    title: "Appointment calendar",
    description: "Manage appointments by day, week, or month.",
    sampleData: "_components/events-data.ts",
  },
  "/dashboard/kanban": {
    title: "Triage board",
    description: "Move referrals and follow-ups through workflow stages.",
    sampleData: "_components/data.ts",
  },
  "/dashboard/tasks": {
    title: "Clinical tasks",
    description: "Filter tasks by status and priority.",
    sampleData: "_components/data.ts",
  },
  "/dashboard/invoice": {
    title: "Claims & invoices",
    description: "Add line items, preview totals, and print patient statements.",
    sampleData: "_components/data.ts",
  },
  "/dashboard/profile": {
    title: "Staff profile",
    description: "Review credentials, documents, and time off.",
    sampleData: "_components/profile-data.ts",
  },
  "/dashboard/users": {
    title: "Staff accounts",
    description: "Manage staff access, roles, and pending invitations.",
    sampleData: "_components/data.tsx",
  },
  "/dashboard/roles": {
    title: "Roles and permissions",
    description: "Compare role permissions across clinic departments.",
    sampleData: "_components/roles-table/data.ts",
  },
  "/auth/v2/login": {
    title: "Sign in",
    description: "ClinicPulse staff sign-in page.",
  },
  "/auth/v2/register": {
    title: "Create account",
    description: "ClinicPulse staff registration page.",
  },
} satisfies Record<ScreenPath, Guide>;
