import { patients } from "@/data/patients";

import type { BoardState, Column, TaskOwnerProfile, TaskTeam } from "./types";

export const columns = [
  { id: "waiting", title: "Waiting" },
  { id: "triage", title: "Triage" },
  { id: "with-doctor", title: "With doctor" },
  { id: "observation", title: "Observation" },
  { id: "discharged", title: "Discharged" },
] as const satisfies readonly Column[];

export const columnIds = columns.map((column) => column.id);

export const tagTones: Record<TaskTeam, string> = {
  "Primary Care": "bg-blue-500/10 text-blue-700 dark:text-blue-300",
  Cardiology: "bg-red-500/10 text-red-700 dark:text-red-300",
  Pediatrics: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  "Internal Med": "bg-indigo-500/10 text-indigo-700 dark:text-indigo-300",
  Orthopedics: "bg-orange-500/10 text-orange-700 dark:text-orange-300",
  "Triage RN": "bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
};

const p = (id: string) => {
  const found = patients.find((patient) => patient.id === id);
  return found ? `${found.name} (${found.id})` : id;
};

const staffOwners = {
  patel: {
    name: "Dr. Maya Patel",
    tone: "[&_[data-slot=avatar-fallback]]:bg-zinc-100 [&_[data-slot=avatar-fallback]]:text-zinc-700 after:border-zinc-200 dark:[&_[data-slot=avatar-fallback]]:bg-zinc-500/15 dark:[&_[data-slot=avatar-fallback]]:text-zinc-300 dark:after:border-zinc-500/20",
  },
  brooks: {
    name: "Dr. Julian Brooks",
    tone: "[&_[data-slot=avatar-fallback]]:bg-red-100 [&_[data-slot=avatar-fallback]]:text-red-700 after:border-red-200 dark:[&_[data-slot=avatar-fallback]]:bg-red-500/15 dark:[&_[data-slot=avatar-fallback]]:text-red-300 dark:after:border-red-500/20",
  },
  alvarez: {
    name: "Dr. Elena Alvarez",
    tone: "[&_[data-slot=avatar-fallback]]:bg-indigo-100 [&_[data-slot=avatar-fallback]]:text-indigo-700 after:border-indigo-200 dark:[&_[data-slot=avatar-fallback]]:bg-indigo-500/15 dark:[&_[data-slot=avatar-fallback]]:text-indigo-300 dark:after:border-indigo-500/20",
  },
  raman: {
    name: "Dr. Priya Raman",
    tone: "[&_[data-slot=avatar-fallback]]:bg-emerald-100 [&_[data-slot=avatar-fallback]]:text-emerald-700 after:border-emerald-200 dark:[&_[data-slot=avatar-fallback]]:bg-emerald-500/15 dark:[&_[data-slot=avatar-fallback]]:text-emerald-300 dark:after:border-emerald-500/20",
  },
  nguyen: {
    name: "Dr. David Nguyen",
    tone: "[&_[data-slot=avatar-fallback]]:bg-orange-100 [&_[data-slot=avatar-fallback]]:text-orange-700 after:border-orange-200 dark:[&_[data-slot=avatar-fallback]]:bg-orange-500/15 dark:[&_[data-slot=avatar-fallback]]:text-orange-300 dark:after:border-orange-500/20",
  },
  reyes: {
    name: "Nurse Kayla Reyes",
    tone: "[&_[data-slot=avatar-fallback]]:bg-sky-100 [&_[data-slot=avatar-fallback]]:text-sky-700 after:border-sky-200 dark:[&_[data-slot=avatar-fallback]]:bg-sky-500/15 dark:[&_[data-slot=avatar-fallback]]:text-sky-300 dark:after:border-sky-500/20",
  },
  chen: {
    name: "Nurse Marcus Chen",
    tone: "[&_[data-slot=avatar-fallback]]:bg-violet-100 [&_[data-slot=avatar-fallback]]:text-violet-700 after:border-violet-200 dark:[&_[data-slot=avatar-fallback]]:bg-violet-500/15 dark:[&_[data-slot=avatar-fallback]]:text-violet-300 dark:after:border-violet-500/20",
  },
} satisfies Record<string, TaskOwnerProfile>;

export const initialBoard: BoardState = {
  waiting: [
    {
      id: "MRN-48207",
      title: p("MRN-48207"),
      description: "Right shoulder impingement evaluation; Self-Pay. Allergy: Latex.",
      priority: "Medium",
      dueDate: "Check-in 09:40",
      progress: 10,
      owner: staffOwners.nguyen,
      team: "Orthopedics",
      insights: [{ label: "Comments", count: 1 }],
    },
    {
      id: "MRN-48193",
      title: p("MRN-48193"),
      description: "Prediabetes nutrition counseling & A1C 5.9% review.",
      priority: "Low",
      dueDate: "Check-in 09:55",
      progress: 10,
      owner: staffOwners.alvarez,
      team: "Internal Med",
      insights: [{ label: "Documents", count: 1 }],
    },
    {
      id: "MRN-48188",
      title: p("MRN-48188"),
      description: "New patient annual wellness check & baseline lab order.",
      priority: "Low",
      dueDate: "Check-in 10:05",
      progress: 5,
      owner: staffOwners.patel,
      team: "Primary Care",
      insights: [{ label: "Attachments", count: 1 }],
    },
  ],
  triage: [
    {
      id: "MRN-48208",
      title: p("MRN-48208"),
      description: "Low ferritin (11 ng/mL) & fatigue follow-up. Prior auth pending.",
      priority: "High",
      dueDate: "Station 2 · 10:08",
      progress: 35,
      owner: staffOwners.reyes,
      team: "Triage RN",
      insights: [
        { label: "Attachments", count: 1 },
        { label: "Comments", count: 3 },
      ],
    },
    {
      id: "MRN-48200",
      title: p("MRN-48200"),
      description: "Well-child visit & peanut allergy EpiPen plan update.",
      priority: "Medium",
      dueDate: "Room 2 · 10:12",
      progress: 40,
      owner: staffOwners.chen,
      team: "Pediatrics",
      insights: [{ label: "Documents", count: 2 }],
    },
  ],
  "with-doctor": [
    {
      id: "MRN-48210",
      title: p("MRN-48210"),
      description: "Annual physical & asthma review. Allergy: Penicillin, Shellfish.",
      priority: "Medium",
      dueDate: "Room 4 · 10:18",
      progress: 65,
      owner: staffOwners.patel,
      team: "Primary Care",
      insights: [
        { label: "Comments", count: 2 },
        { label: "Documents", count: 1 },
      ],
    },
    {
      id: "MRN-48209",
      title: p("MRN-48209"),
      description: "BP 134/82 on Lisinopril 20 mg; fasting lipid panel ordered.",
      priority: "High",
      dueDate: "Suite 302 · 10:20",
      progress: 70,
      owner: staffOwners.brooks,
      team: "Cardiology",
      insights: [
        { label: "Attachments", count: 2 },
        { label: "Comments", count: 2 },
      ],
    },
    {
      id: "MRN-48189",
      title: p("MRN-48189"),
      description: "Lumbar disc herniation; MRI approved (PA-2026-88412). Allergy: Morphine.",
      priority: "High",
      dueDate: "Suite 315 · 10:22",
      progress: 60,
      owner: staffOwners.nguyen,
      team: "Orthopedics",
      insights: [{ label: "Documents", count: 2 }],
    },
  ],
  observation: [
    {
      id: "MRN-48199",
      title: p("MRN-48199"),
      description: "Atrial fibrillation monitoring post 12-lead ECG (HR 68 bpm, stable).",
      priority: "High",
      dueDate: "Obs Bay 1 · 09:50",
      progress: 80,
      owner: staffOwners.brooks,
      team: "Cardiology",
      insights: [
        { label: "Attachments", count: 1 },
        { label: "Comments", count: 4 },
      ],
    },
    {
      id: "MRN-48192",
      title: p("MRN-48192"),
      description: "Winter asthma spirometry & post-inhaler observation.",
      priority: "Medium",
      dueDate: "Obs Bay 2 · 10:02",
      progress: 85,
      owner: staffOwners.raman,
      team: "Pediatrics",
      insights: [{ label: "Comments", count: 2 }],
    },
  ],
  discharged: [
    {
      id: "MRN-48201",
      title: p("MRN-48201"),
      description: "Post-rehab ankle sprain cleared for regular activity.",
      priority: "Low",
      dueDate: "Discharged 09:15",
      progress: 100,
      owner: staffOwners.nguyen,
      team: "Orthopedics",
      insights: [{ label: "Documents", count: 1 }],
    },
    {
      id: "MRN-48205",
      title: p("MRN-48205"),
      description: "Acute bronchitis resolved; lungs clear on auscultation.",
      priority: "Low",
      dueDate: "Discharged 09:30",
      progress: 100,
      owner: staffOwners.alvarez,
      team: "Internal Med",
      insights: [{ label: "Comments", count: 1 }],
    },
    {
      id: "MRN-48197",
      title: p("MRN-48197"),
      description: "Wrist X-ray negative for fracture; brace removed.",
      priority: "Low",
      dueDate: "Discharged 09:42",
      progress: 100,
      owner: staffOwners.nguyen,
      team: "Orthopedics",
      insights: [{ label: "Attachments", count: 1 }],
    },
  ],
};
