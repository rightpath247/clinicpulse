import type { LucideIcon } from "lucide-react";
import {
  Clock3,
  FlaskConical,
  HeartPulse,
  Inbox,
  Mail,
  MessageCircle,
  Phone,
  Send,
  Star,
  Stethoscope,
  User,
} from "lucide-react";

import { patients } from "@/data/patients";

const p = (id: string) => {
  const found = patients.find((patient) => patient.id === id);
  return found ? `${found.name} (${found.id})` : id;
};

export type Conversation = {
  id: number;
  group: "Pinned" | "Today" | "Yesterday";
  name: string;
  subject: string;
  preview: string;
  time: string;
  isUnread: boolean;
  isOnline: boolean;
  unreadCount: number;
  contact: Contact;
  messages: Message[];
};

export type Message = {
  id: number;
  align: "start" | "end";
  text: string;
  time: string;
  reaction?: string;
};

export type Contact = {
  name: string;
  role: string;
  company: string;
  email: string;
  phone: string;
  website: string;
  location: string;
  timezone: string;
  status: string;
  qualifiedAt: string;
  tags: string[];
};

export type NavItem = {
  id: string;
  title: string;
  label?: string;
  icon: LucideIcon;
  isActive: boolean;
};

export const conversations: Conversation[] = [
  // Pinned
  {
    id: 1,
    group: "Pinned",
    name: "Nurse Kayla Reyes",
    subject: `Low ferritin flag — ${p("MRN-48208")}`,
    preview: "Patient called asking about fatigue results from Pacific Quest Diagnostics.",
    time: "Just now",
    isUnread: true,
    isOnline: true,
    unreadCount: 2,
    contact: {
      name: "Nurse Kayla Reyes",
      role: "Triage RN",
      company: "Internal Medicine",
      email: "k.reyes@clinicpulse.org",
      phone: "Ext. 214",
      website: "clinicpulse.org/internal-med",
      location: "Wing B · Triage Station 2",
      timezone: "PST (UTC-8)",
      status: "On Duty",
      qualifiedAt: "07:00 AM",
      tags: ["RN", "Triage", "Urgent"],
    },
    messages: [
      {
        id: 101,
        align: "start",
        text: `Dr. Patel, ${p("MRN-48208")} just called asking about her CBC & ferritin results. Ferritin came back at 11 ng/mL and Hgb is 10.9 g/dL.`,
        time: "8 min ago",
      },
      {
        id: 102,
        align: "end",
        text: "Thanks, Kayla. I just saw the notice in Referrals Inbox. Please let her know we want to increase iron support and recheck labs in 6 weeks.",
        time: "6 min ago",
      },
      {
        id: 103,
        align: "start",
        text: "Got it. Should I also flag her denied follow-up lab prior auth for Billing?",
        time: "4 min ago",
      },
      {
        id: 104,
        align: "end",
        text: "Yes, please loop in Front Desk and Billing so we get the UnitedHealth auth cleared before booking the recheck.",
        time: "2 min ago",
        reaction: "👍",
      },
    ],
  },
  {
    id: 2,
    group: "Pinned",
    name: "Dr. Julian Brooks",
    subject: `BP & lipid follow-up — ${p("MRN-48209")}`,
    preview: "BP 134/82 on Lisinopril 20 mg. Confirming 6-week recheck with lab draw.",
    time: "12m",
    isUnread: false,
    isOnline: true,
    unreadCount: 0,
    contact: {
      name: "Dr. Julian Brooks",
      role: "Attending Cardiologist",
      company: "Cardiology",
      email: "j.brooks@clinicpulse.org",
      phone: "Ext. 308",
      website: "clinicpulse.org/cardiology",
      location: "Wing C · Suite 302",
      timezone: "PST (UTC-8)",
      status: "In Clinic",
      qualifiedAt: "08:00 AM",
      tags: ["MD", "Cardiology", "Follow-up"],
    },
    messages: [
      {
        id: 201,
        align: "start",
        text: `Quick handoff on ${p("MRN-48209")}. Clinic BP was 134/82 mmHg today. Keeping Lisinopril at 20 mg daily and ordered fasting lipids.`,
        time: "18 min ago",
      },
      {
        id: 202,
        align: "end",
        text: "Noted. Allergy banner for Sulfa drugs (Hives) is up to date in his chart.",
        time: "15 min ago",
      },
      {
        id: 203,
        align: "start",
        text: "Great — asked Front Desk to book his 6-week follow-up after the fasting draw.",
        time: "12 min ago",
        reaction: "✅",
      },
    ],
  },
  {
    id: 3,
    group: "Pinned",
    name: "Jordan Ellis (Front Desk)",
    subject: `MRI prior auth approved — ${p("MRN-48189")}`,
    preview: "Cascade Imaging sent PA-2026-88412. Ready to call patient for scheduling.",
    time: "28m",
    isUnread: true,
    isOnline: true,
    unreadCount: 1,
    contact: {
      name: "Jordan Ellis",
      role: "Patient Access Coordinator",
      company: "Front Desk & Scheduling",
      email: "j.ellis@clinicpulse.org",
      phone: "Ext. 101",
      website: "clinicpulse.org/scheduling",
      location: "Main Lobby · Check-in Desk",
      timezone: "PST (UTC-8)",
      status: "On Duty",
      qualifiedAt: "07:30 AM",
      tags: ["Front Desk", "Prior Auth", "Scheduling"],
    },
    messages: [
      {
        id: 301,
        align: "start",
        text: `Heads up: prior auth PA-2026-88412 just came through for ${p("MRN-48189")}'s lumbar spine MRI.`,
        time: "32 min ago",
      },
      {
        id: 302,
        align: "end",
        text: "Awesome! Please let Dr. David Nguyen's MA know and call the patient to schedule at Westside Imaging.",
        time: "30 min ago",
      },
      {
        id: 303,
        align: "start",
        text: "Will do right after check-in rush clears.",
        time: "28 min ago",
        reaction: "👍",
      },
    ],
  },
  // Today
  {
    id: 4,
    group: "Today",
    name: "Dr. Priya Raman",
    subject: `School EpiPen form ready — ${p("MRN-48200")}`,
    preview: "Signed anaphylaxis plan uploaded. Parent asked for a fax copy to the school.",
    time: "10:42 AM",
    isUnread: true,
    isOnline: true,
    unreadCount: 2,
    contact: {
      name: "Dr. Priya Raman",
      role: "Pediatrician",
      company: "Pediatrics",
      email: "p.raman@clinicpulse.org",
      phone: "Ext. 412",
      website: "clinicpulse.org/pediatrics",
      location: "Wing A · Suite 108",
      timezone: "PST (UTC-8)",
      status: "In Clinic",
      qualifiedAt: "08:00 AM",
      tags: ["MD", "Pediatrics", "Allergy"],
    },
    messages: [
      {
        id: 401,
        align: "start",
        text: `Signed the updated peanut allergy EpiPen action plan for ${p("MRN-48200")}. Auto-injector expiration verified through 2028.`,
        time: "10:42 AM",
      },
      {
        id: 402,
        align: "end",
        text: "Thank you, Priya! I'll have Referrals Desk fax it to the school nurse and file it in Medical Records.",
        time: "10:45 AM",
        reaction: "🙏",
      },
    ],
  },
  {
    id: 5,
    group: "Today",
    name: "Nurse Marcus Chen",
    subject: `Room 4 ready — ${p("MRN-48210")}`,
    preview: "Vitals normal (BP 116/74, HR 68, SpO2 99%). Penicillin allergy confirmed.",
    time: "10:15 AM",
    isUnread: false,
    isOnline: true,
    unreadCount: 0,
    contact: {
      name: "Nurse Marcus Chen",
      role: "Clinic RN",
      company: "Primary Care",
      email: "m.chen@clinicpulse.org",
      phone: "Ext. 205",
      website: "clinicpulse.org/primary-care",
      location: "Wing A · Exam Rooms 1–6",
      timezone: "PST (UTC-8)",
      status: "On Duty",
      qualifiedAt: "07:00 AM",
      tags: ["RN", "Primary Care", "Rooming"],
    },
    messages: [
      {
        id: 501,
        align: "start",
        text: `${p("MRN-48210")} is roomed in Exam 4 for her annual physical. Vitals: BP 116/74, HR 68, Temp 98.4°F, SpO2 99%.`,
        time: "10:15 AM",
      },
      {
        id: 502,
        align: "start",
        text: "Confirmed Penicillin (Rash) and Shellfish (Mild) allergies. She's asking about renewing fluticasone and albuterol.",
        time: "10:16 AM",
      },
      {
        id: 503,
        align: "end",
        text: "Thanks Marcus, wrapping up my note and heading to Room 4 in 2 minutes.",
        time: "10:18 AM",
        reaction: "👍",
      },
    ],
  },
  {
    id: 6,
    group: "Today",
    name: "Dr. Elena Alvarez",
    subject: `Nutrition referral — ${p("MRN-48193")}`,
    preview: "A1C 5.9% (prediabetes). Patient prefers afternoon telehealth under Aetna HMO.",
    time: "9:48 AM",
    isUnread: false,
    isOnline: false,
    unreadCount: 0,
    contact: {
      name: "Dr. Elena Alvarez",
      role: "Internal Medicine Physician",
      company: "Internal Medicine",
      email: "e.alvarez@clinicpulse.org",
      phone: "Ext. 221",
      website: "clinicpulse.org/internal-med",
      location: "Wing B · Suite 204",
      timezone: "PST (UTC-8)",
      status: "In Telehealth",
      qualifiedAt: "08:30 AM",
      tags: ["MD", "Internal Medicine", "Telehealth"],
    },
    messages: [
      {
        id: 601,
        align: "start",
        text: `Could Front Desk schedule an outpatient dietitian consult for ${p("MRN-48193")}? He prefers afternoon telehealth slots.`,
        time: "9:48 AM",
      },
      {
        id: 602,
        align: "end",
        text: "Confirmed — routing to Referrals Desk and noting Aetna HMO coverage check.",
        time: "9:51 AM",
      },
    ],
  },
  {
    id: 7,
    group: "Today",
    name: "Tessa Morgan (Front Desk)",
    subject: `Self-Pay estimate requested — ${p("MRN-48207")}`,
    preview: "Calling before scheduling 6 PT sessions for right shoulder impingement.",
    time: "9:22 AM",
    isUnread: true,
    isOnline: true,
    unreadCount: 1,
    contact: {
      name: "Tessa Morgan",
      role: "Scheduling Specialist",
      company: "Front Desk & Billing",
      email: "t.morgan@clinicpulse.org",
      phone: "Ext. 104",
      website: "clinicpulse.org/billing",
      location: "Main Lobby · Desk 2",
      timezone: "PST (UTC-8)",
      status: "On Duty",
      qualifiedAt: "08:00 AM",
      tags: ["Front Desk", "Self-Pay", "PT"],
    },
    messages: [
      {
        id: 701,
        align: "start",
        text: `Dr. Nguyen's PT referral for ${p("MRN-48207")} is in. Patient is Self-Pay — can we share the 6-session package quote before booking?`,
        time: "9:22 AM",
      },
      {
        id: 702,
        align: "end",
        text: "Yes, please send him the transparent outpatient PT bundle rate and note his Latex allergy on the referral packet.",
        time: "9:26 AM",
      },
    ],
  },
  // Yesterday
  {
    id: 8,
    group: "Yesterday",
    name: "Dr. David Nguyen",
    subject: `Discharge clearance — ${p("MRN-48201")}`,
    preview: "Full ankle range of motion restored. Cleared for regular activity.",
    time: "Yesterday",
    isUnread: false,
    isOnline: false,
    unreadCount: 0,
    contact: {
      name: "Dr. David Nguyen",
      role: "Orthopedic Specialist",
      company: "Orthopedics",
      email: "d.nguyen@clinicpulse.org",
      phone: "Ext. 319",
      website: "clinicpulse.org/orthopedics",
      location: "Wing C · Suite 315",
      timezone: "PST (UTC-8)",
      status: "Off Shift",
      qualifiedAt: "Yesterday",
      tags: ["MD", "Orthopedics", "Cleared"],
    },
    messages: [
      {
        id: 801,
        align: "start",
        text: `Completed post-rehab visit for ${p("MRN-48201")}. Ankle sprain fully healed — discharged from orthopedic follow-up.`,
        time: "Yesterday",
      },
      {
        id: 802,
        align: "end",
        text: "Thanks David! Updated his care status to Discharged in the Patient Registry.",
        time: "Yesterday",
        reaction: "✅",
      },
    ],
  },
  {
    id: 9,
    group: "Yesterday",
    name: "Nurse Kayla Reyes",
    subject: `Quarterly A1C reviewed — ${p("MRN-48206")}`,
    preview: "A1C 6.7%, down from 7.0%. Patient notified and grateful.",
    time: "Yesterday",
    isUnread: false,
    isOnline: true,
    unreadCount: 0,
    contact: {
      name: "Nurse Kayla Reyes",
      role: "Triage RN",
      company: "Internal Medicine",
      email: "k.reyes@clinicpulse.org",
      phone: "Ext. 214",
      website: "clinicpulse.org/internal-med",
      location: "Wing B · Triage Station 2",
      timezone: "PST (UTC-8)",
      status: "On Duty",
      qualifiedAt: "07:00 AM",
      tags: ["RN", "Lab Follow-up", "Primary Care"],
    },
    messages: [
      {
        id: 901,
        align: "start",
        text: `Spoke with ${p("MRN-48206")} to share her A1C result (6.7%). She's continuing Metformin 500 mg twice daily.`,
        time: "Yesterday",
      },
      {
        id: 902,
        align: "end",
        text: "Wonderful progress. Please schedule her next quarterly check for March.",
        time: "Yesterday",
        reaction: "👍",
      },
    ],
  },
];

export const navItems: NavItem[] = [
  { id: "inbox", title: "All Messages", label: String(conversations.length), icon: Inbox, isActive: true },
  {
    id: "mentions",
    title: "Unread",
    label: String(conversations.filter((c) => c.isUnread).length),
    icon: Mail,
    isActive: false,
  },
  { id: "snoozed", title: "Follow-ups", icon: Clock3, isActive: false },
  { id: "sent", title: "Sent", icon: Send, isActive: false },
  { id: "all", title: "Care Handoffs", icon: MessageCircle, isActive: false },
  { id: "unassigned", title: "Unassigned", label: "2", icon: User, isActive: false },
];

export const channelItems: NavItem[] = [
  { id: "doctors", title: "Doctors", label: "4", icon: Stethoscope, isActive: false },
  { id: "nurses", title: "Nurses", label: "3", icon: HeartPulse, isActive: false },
  { id: "front-desk", title: "Front Desk", label: "2", icon: Phone, isActive: false },
  { id: "labs", title: "Lab Notices", label: "2", icon: FlaskConical, isActive: false },
];

export const viewItems: NavItem[] = [
  { id: "urgent", title: "Urgent Handoffs", label: "3", icon: Star, isActive: false },
  { id: "referrals", title: "Referrals", label: "4", icon: Inbox, isActive: false },
  { id: "pending-labs", title: "Pending Labs", label: "2", icon: FlaskConical, isActive: false },
];

export const currentUser = {
  name: "Dr. Maya Patel",
  email: "m.patel@clinicpulse.org",
};
