import { ArrowDown, ArrowRight, ArrowUp, CheckCircle, Circle, CircleOff, HelpCircle, Timer } from "lucide-react";
import { z } from "zod";

import { patients } from "@/data/patients";

const taskSchema = z.object({
  id: z.string(),
  title: z.string(),
  status: z.string(),
  label: z.string(),
  priority: z.string(),
});

export type Task = z.infer<typeof taskSchema>;

const p = (id: string) => {
  const found = patients.find((patient) => patient.id === id);
  return found ? `${found.name} (${found.id})` : id;
};

const tasksData = [
  {
    id: "ORD-1042",
    title: `Review abnormal ferritin (11 ng/mL) and Hgb (10.9 g/dL) — ${p("MRN-48208")}`,
    status: "todo",
    label: "lab review",
    priority: "high",
  },
  {
    id: "ORD-1041",
    title: `Submit appeal documentation for denied renal panel claim — ${p("MRN-48195")}`,
    status: "in progress",
    label: "pending order",
    priority: "high",
  },
  {
    id: "ORD-1040",
    title: `Schedule 6-week BP follow-up and fasting lipid draw — ${p("MRN-48209")}`,
    status: "todo",
    label: "follow-up",
    priority: "high",
  },
  {
    id: "ORD-1039",
    title: `Coordinate Westside lumbar MRI slot (PA-2026-88412) — ${p("MRN-48189")}`,
    status: "in progress",
    label: "pending order",
    priority: "medium",
  },
  {
    id: "ORD-1038",
    title: `Sign off quarterly A1C result (6.7%) and renew Metformin — ${p("MRN-48206")}`,
    status: "done",
    label: "lab review",
    priority: "medium",
  },
  {
    id: "ORD-1037",
    title: `Fax signed peanut allergy EpiPen action plan to school — ${p("MRN-48200")}`,
    status: "in progress",
    label: "pending order",
    priority: "high",
  },
  {
    id: "ORD-1036",
    title: `Provide Self-Pay 6-session PT package quote before booking — ${p("MRN-48207")}`,
    status: "todo",
    label: "follow-up",
    priority: "medium",
  },
  {
    id: "ORD-1035",
    title: `Confirm TSH (2.1 mIU/L) and refill Levothyroxine 75 mcg — ${p("MRN-48204")}`,
    status: "done",
    label: "lab review",
    priority: "low",
  },
  {
    id: "ORD-1034",
    title: `Attach Q4 CPAP adherence report ahead of Cardiology visit — ${p("MRN-48203")}`,
    status: "todo",
    label: "lab review",
    priority: "medium",
  },
  {
    id: "ORD-1033",
    title: `Route dietitian telehealth referral under Aetna HMO — ${p("MRN-48193")}`,
    status: "in progress",
    label: "pending order",
    priority: "low",
  },
  {
    id: "ORD-1032",
    title: `Co-sign 12-lead ECG tracing (rate controlled, 68 bpm) — ${p("MRN-48199")}`,
    status: "done",
    label: "lab review",
    priority: "medium",
  },
  {
    id: "ORD-1031",
    title: `Schedule 3-month anxiety medication check-in (telehealth) — ${p("MRN-48202")}`,
    status: "backlog",
    label: "follow-up",
    priority: "low",
  },
  {
    id: "ORD-1030",
    title: `Check winter asthma action plan and inhaler technique note — ${p("MRN-48192")}`,
    status: "done",
    label: "follow-up",
    priority: "low",
  },
  {
    id: "ORD-1029",
    title: `Evaluate Omeprazole step-down trial after 8 weeks — ${p("MRN-48196")}`,
    status: "backlog",
    label: "follow-up",
    priority: "low",
  },
  {
    id: "ORD-1028",
    title: `Follow up baseline wellness lab orders — ${p("MRN-48188")}`,
    status: "todo",
    label: "lab review",
    priority: "medium",
  },
  {
    id: "ORD-1027",
    title: `Confirm statin and metformin adherence at 90-day mark — ${p("MRN-48187")}`,
    status: "backlog",
    label: "follow-up",
    priority: "medium",
  },
  {
    id: "ORD-1026",
    title: `Cancel duplicate vitamin D lab order after chart review — ${p("MRN-48198")}`,
    status: "canceled",
    label: "pending order",
    priority: "low",
  },
  {
    id: "ORD-1025",
    title: `Confirm full recovery post-antibiotics (resolved sinusitis) — ${p("MRN-48191")}`,
    status: "done",
    label: "follow-up",
    priority: "low",
  },
  {
    id: "ORD-1024",
    title: `Verify Metoprolol ER refill tolerance on follow-up call — ${p("MRN-48190")}`,
    status: "todo",
    label: "follow-up",
    priority: "medium",
  },
  {
    id: "ORD-1023",
    title: `Upload annual physical exam summary to patient portal — ${p("MRN-48210")}`,
    status: "done",
    label: "pending order",
    priority: "low",
  },
];

export const tasks = z.array(taskSchema).parse(tasksData);

export const labels = [
  {
    value: "follow-up",
    label: "Follow-up",
  },
  {
    value: "lab review",
    label: "Lab Review",
  },
  {
    value: "pending order",
    label: "Pending Order",
  },
];

export const statuses = [
  {
    value: "backlog",
    label: "Queued",
    icon: HelpCircle,
  },
  {
    value: "todo",
    label: "Pending",
    icon: Circle,
  },
  {
    value: "in progress",
    label: "In Progress",
    icon: Timer,
  },
  {
    value: "done",
    label: "Completed",
    icon: CheckCircle,
  },
  {
    value: "canceled",
    label: "Canceled",
    icon: CircleOff,
  },
];

export const priorities = [
  {
    label: "Low",
    value: "low",
    icon: ArrowDown,
  },
  {
    label: "Medium",
    value: "medium",
    icon: ArrowRight,
  },
  {
    label: "High",
    value: "high",
    icon: ArrowUp,
  },
];
