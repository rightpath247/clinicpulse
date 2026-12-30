import {
  Activity,
  Banknote,
  BedDouble,
  Calendar,
  ChartNoAxesCombined,
  CheckSquare,
  ContactRound,
  FolderOpen,
  HeartPulse,
  Kanban,
  LayoutDashboard,
  ListTodo,
  Lock,
  type LucideIcon,
  Mail,
  MessageSquare,
  Package,
  ReceiptText,
  Server,
  ShieldCheck,
  Stethoscope,
  UserRound,
  Users,
} from "lucide-react";

export type NavBadge = "new" | "updated" | "soon";

interface NavItemBase {
  id: string;
  title: string;
  icon?: LucideIcon;
  badge?: NavBadge;
}

export interface NavSubItem extends NavItemBase {
  url: string;
  disabled?: boolean;
  newTab?: boolean;
}

type NavDestination = { disabled?: false; url: string; newTab?: boolean } | { disabled: true; url?: never };

export type NavMainLinkItem = NavItemBase & NavDestination & { subItems?: never };

export interface NavMainParentItem extends NavItemBase {
  disabled?: boolean;
  subItems: NavSubItem[];
}

export type NavMainItem = NavMainLinkItem | NavMainParentItem;

export interface NavGroup {
  id: number;
  label?: string;
  items: NavMainItem[];
}

export const sidebarItems: NavGroup[] = [
  {
    id: 1,
    label: "Overview",
    items: [
      {
        id: "overview",
        title: "Clinic Overview",
        url: "/dashboard/default",
        icon: LayoutDashboard,
      },
      {
        id: "analytics",
        title: "Analytics",
        url: "/dashboard/analytics",
        icon: ChartNoAxesCombined,
      },
    ],
  },
  {
    id: 2,
    label: "Patients",
    items: [
      {
        id: "patients",
        title: "Patient Registry",
        url: "/dashboard/patients",
        icon: Users,
      },
      {
        id: "records",
        title: "Medical Records",
        url: "/dashboard/file-manager",
        icon: FolderOpen,
      },
    ],
  },
  {
    id: 3,
    label: "Scheduling",
    items: [
      {
        id: "calendar",
        title: "Appointments",
        url: "/dashboard/calendar",
        icon: Calendar,
      },
      {
        id: "daily-queue",
        title: "Daily Queue",
        url: "/dashboard/productivity",
        icon: ListTodo,
      },
      {
        id: "mail",
        title: "Referrals Inbox",
        url: "/mail",
        icon: Mail,
      },
      {
        id: "chat",
        title: "Care Team Chat",
        url: "/chat",
        icon: MessageSquare,
      },
    ],
  },
  {
    id: 4,
    label: "Clinical",
    items: [
      {
        id: "clinical-workspace",
        title: "Clinical Workspace",
        url: "/dashboard/clinical",
        icon: Stethoscope,
      },
      {
        id: "patient-monitoring",
        title: "Patient Monitoring",
        url: "/dashboard/patient-monitoring",
        icon: HeartPulse,
      },
      {
        id: "tasks",
        title: "Clinical Tasks",
        url: "/dashboard/tasks",
        icon: CheckSquare,
      },
      {
        id: "kanban",
        title: "Triage Board",
        url: "/dashboard/kanban",
        icon: Kanban,
      },
    ],
  },
  {
    id: 5,
    label: "Billing",
    items: [
      {
        id: "finance",
        title: "Revenue Cycle",
        url: "/dashboard/finance",
        icon: Banknote,
      },
      {
        id: "invoice",
        title: "Claims & Invoices",
        url: "/dashboard/invoice",
        icon: ReceiptText,
      },
    ],
  },
  {
    id: 6,
    label: "Admin",
    items: [
      {
        id: "hr",
        title: "Staff Directory",
        url: "/dashboard/hr",
        icon: ContactRound,
      },
      {
        id: "users",
        title: "Staff Accounts",
        url: "/dashboard/users",
        icon: ShieldCheck,
      },
      {
        id: "roles",
        title: "Roles & Permissions",
        url: "/dashboard/roles",
        icon: Lock,
      },
      {
        id: "infrastructure",
        title: "Clinic Systems",
        url: "/dashboard/infrastructure",
        icon: Server,
      },
      {
        id: "beds",
        title: "Bed Map",
        url: "/dashboard/beds",
        icon: BedDouble,
      },
      {
        id: "inventory",
        title: "Inventory",
        url: "/dashboard/inventory",
        icon: Package,
      },
      {
        id: "profile",
        title: "My Profile",
        url: "/dashboard/profile",
        icon: UserRound,
      },
      {
        id: "auth",
        title: "Authentication",
        icon: Activity,
        subItems: [
          { id: "auth-login-v2", title: "Sign In", url: "/auth/v2/login", newTab: true },
          { id: "auth-register-v2", title: "Create Account", url: "/auth/v2/register", newTab: true },
        ],
      },
    ],
  },
];
