import { File, FileCheck2, FileImage, FileText, FlaskConical } from "lucide-react";

import { patients } from "@/data/patients";

export type FileKind = "lab" | "imaging" | "referral" | "consent" | "summary";
export type FileManagerView = "grid" | "list";

export const fileIcons = {
  lab: FlaskConical,
  imaging: FileImage,
  referral: FileText,
  consent: FileCheck2,
  summary: File,
} satisfies Record<FileKind, typeof File>;

export const fileKindLabels: Record<FileKind, string> = {
  lab: "Lab Report",
  imaging: "Imaging",
  referral: "Referral",
  consent: "Consent Form",
  summary: "Clinical Summary",
};

export interface FileManagerFolder {
  id: string;
  name: string;
  fileCount: number;
  size: string;
  updatedAt: string;
}

export interface FileManagerFile {
  id: string;
  name: string;
  kind: FileKind;
  size: string;
  owner: string;
  ownerInitials: string;
  modifiedAt: string;
  shared: boolean;
  starred: boolean;
}

const patientName = (id: string) => {
  const found = patients.find((patient) => patient.id === id);
  return found ? `${found.name} (${found.id})` : id;
};

export const folders: FileManagerFolder[] = [
  {
    id: "lab-reports",
    name: "Lab Reports",
    fileCount: 34,
    size: "42 MB",
    updatedAt: "18 min ago",
  },
  {
    id: "imaging-studies",
    name: "Imaging Studies",
    fileCount: 19,
    size: "1.4 GB",
    updatedAt: "Today",
  },
  {
    id: "specialist-referrals",
    name: "Specialist Referrals",
    fileCount: 22,
    size: "28 MB",
    updatedAt: "Yesterday",
  },
  {
    id: "consent-forms",
    name: "Consent Forms",
    fileCount: 48,
    size: "16 MB",
    updatedAt: "Dec 27",
  },
];

export const files: FileManagerFile[] = [
  {
    id: "cbc-ferritin-48208",
    name: `CBC & Ferritin Panel — ${patientName("MRN-48208")}.pdf`,
    kind: "lab",
    size: "420 KB",
    owner: "Dr. Elena Alvarez",
    ownerInitials: "EA",
    modifiedAt: "18 min ago",
    shared: true,
    starred: true,
  },
  {
    id: "cardiology-note-48209",
    name: `Cardiology Consult Referral — ${patientName("MRN-48209")}.pdf`,
    kind: "referral",
    size: "680 KB",
    owner: "Dr. Julian Brooks",
    ownerInitials: "JB",
    modifiedAt: "2 hours ago",
    shared: true,
    starred: true,
  },
  {
    id: "lumbar-mri-auth-48189",
    name: `Lumbar Spine MRI Authorization — ${patientName("MRN-48189")}.pdf`,
    kind: "imaging",
    size: "1.8 MB",
    owner: "Dr. David Nguyen",
    ownerInitials: "DN",
    modifiedAt: "Today",
    shared: true,
    starred: false,
  },
  {
    id: "a1c-panel-48206",
    name: `Quarterly A1C Lab Report — ${patientName("MRN-48206")}.pdf`,
    kind: "lab",
    size: "245 KB",
    owner: "Dr. Maya Patel",
    ownerInitials: "MP",
    modifiedAt: "Dec 24, 2026",
    shared: true,
    starred: false,
  },
  {
    id: "ecg-tracing-48199",
    name: `12-Lead ECG Tracing — ${patientName("MRN-48199")}.png`,
    kind: "imaging",
    size: "1.1 MB",
    owner: "Dr. Julian Brooks",
    ownerInitials: "JB",
    modifiedAt: "Dec 15, 2026",
    shared: true,
    starred: true,
  },
  {
    id: "epipen-consent-48200",
    name: `Pediatric Allergy Action Plan — ${patientName("MRN-48200")}.pdf`,
    kind: "consent",
    size: "512 KB",
    owner: "Dr. Priya Raman",
    ownerInitials: "PR",
    modifiedAt: "Dec 16, 2026",
    shared: true,
    starred: true,
  },
  {
    id: "pt-referral-48207",
    name: `Physical Therapy Referral — ${patientName("MRN-48207")}.pdf`,
    kind: "referral",
    size: "310 KB",
    owner: "Dr. David Nguyen",
    ownerInitials: "DN",
    modifiedAt: "Dec 25, 2026",
    shared: false,
    starred: false,
  },
  {
    id: "hipaa-consent-48210",
    name: `Annual HIPAA & Care Consent — ${patientName("MRN-48210")}.pdf`,
    kind: "consent",
    size: "290 KB",
    owner: "Dr. Maya Patel",
    ownerInitials: "MP",
    modifiedAt: "Dec 28, 2026",
    shared: false,
    starred: false,
  },
  {
    id: "cpap-summary-48203",
    name: `Sleep Study & CPAP Summary — ${patientName("MRN-48203")}.pdf`,
    kind: "summary",
    size: "890 KB",
    owner: "Dr. Julian Brooks",
    ownerInitials: "JB",
    modifiedAt: "Dec 20, 2026",
    shared: true,
    starred: false,
  },
  {
    id: "tsh-lab-48204",
    name: `TSH & Free T4 Lab Report — ${patientName("MRN-48204")}.pdf`,
    kind: "lab",
    size: "215 KB",
    owner: "Dr. Maya Patel",
    ownerInitials: "MP",
    modifiedAt: "Dec 21, 2026",
    shared: false,
    starred: false,
  },
  {
    id: "wrist-xray-48197",
    name: `Right Wrist X-Ray Report — ${patientName("MRN-48197")}.png`,
    kind: "imaging",
    size: "2.4 MB",
    owner: "Dr. David Nguyen",
    ownerInitials: "DN",
    modifiedAt: "Dec 12, 2026",
    shared: false,
    starred: false,
  },
  {
    id: "nutrition-ref-48193",
    name: `Dietitian Referral Packet — ${patientName("MRN-48193")}.pdf`,
    kind: "referral",
    size: "375 KB",
    owner: "Dr. Elena Alvarez",
    ownerInitials: "EA",
    modifiedAt: "Dec 7, 2026",
    shared: true,
    starred: false,
  },
];
