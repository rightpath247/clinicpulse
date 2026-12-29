export const screenGroups = [
  {
    name: "ClinicPulse",
    screens: [
      { name: "Clinic overview", label: "Overview", href: "/dashboard/default", icon: "default" },
      { name: "Patient registry", label: "Patients", href: "/dashboard/patients", icon: "patients" },
      { name: "Finance", label: "Billing", href: "/dashboard/finance", icon: "finance" },
      { name: "Analytics", href: "/dashboard/analytics", icon: "analytics" },
      { name: "Productivity", label: "Daily queue", href: "/dashboard/productivity", icon: "productivity" },
      { name: "Infrastructure", label: "Systems", href: "/dashboard/infrastructure", icon: "infrastructure" },
      { name: "File manager", label: "Records", href: "/dashboard/file-manager", icon: "file-manager" },
      {
        name: "Patient monitoring",
        label: "Monitoring",
        href: "/dashboard/patient-monitoring",
        icon: "patient-monitoring",
      },
      { name: "HR", label: "Staff", href: "/dashboard/hr", icon: "hr" },
    ],
  },
  {
    name: "Pages",
    screens: [
      { name: "Mail", href: "/mail", icon: "mail" },
      { name: "Chat", href: "/chat", icon: "chat" },
      { name: "Calendar", href: "/dashboard/calendar", icon: "calendar" },
      { name: "Kanban board", label: "Triage", href: "/dashboard/kanban", icon: "kanban" },
      { name: "Tasks", href: "/dashboard/tasks", icon: "tasks" },
      { name: "Invoice", label: "Claims", href: "/dashboard/invoice", icon: "invoice" },
      { name: "Staff profile", label: "Profile", href: "/dashboard/profile", icon: "profile" },
      { name: "Users", href: "/dashboard/users", icon: "users" },
      { name: "Roles & permissions", label: "Permissions", href: "/dashboard/roles", icon: "roles" },
      { name: "Branded login", label: "Login", href: "/auth/v2/login", icon: "login-branded" },
      { name: "Branded signup", label: "Signup", href: "/auth/v2/register", icon: "signup-branded" },
    ],
  },
] as const;

export type ScreenIconName = (typeof screenGroups)[number]["screens"][number]["icon"];
export const screenCount = screenGroups.reduce((count, { screens }) => count + screens.length, 0);
