import { Archive, CircleHelp, File, Inbox, Keyboard, type LucideIcon, Send, Star, Trash2 } from "lucide-react";
import { siGoogledocs, siGooglephotos } from "simple-icons";

import { patients } from "@/data/patients";

const drMayaPatel = {
  name: "Dr. Maya Patel",
  email: "m.patel@clinicpulse.org",
};

const referralsDesk = {
  name: "Referrals Desk",
  email: "referrals@clinicpulse.org",
};

const p = (id: string) => {
  const found = patients.find((patient) => patient.id === id);
  return found ? `${found.name} (${found.id})` : id;
};

const minutesAgo = (minutes: number) => new Date(Date.now() - minutes * 60_000).toISOString();
const hoursAgo = (hours: number) => minutesAgo(hours * 60);
const daysAgo = (days: number) => hoursAgo(days * 24);

export type Recipient = {
  name: string;
  email: string;
};

export type Attachment = {
  id: string;
  name: string;
  size: string;
  icon: typeof siGoogledocs;
};

type SampleMail = {
  id: string;
  accountId: number;
  from: Recipient;
  to: Recipient[];
  cc?: Recipient[];
  subject: string;
  body: string;
  receivedAt: string;
  folder: "inbox" | "drafts" | "sent" | "archive" | "trash";
  isRead: boolean;
  isPinned: boolean;
  isPriority: boolean;
  labels: string[];
  attachments?: Attachment[];
  messageCount?: number;
};

export type Mail = SampleMail & {
  listDate: string;
  detailDate: string;
};

export type MailNavItem = {
  id: string;
  title: string;
  label?: string;
  icon: LucideIcon;
  isActive: boolean;
};

type MailNavigation = {
  navMain: MailNavItem[];
  folders: MailNavItem[];
  navFooter: MailNavItem[];
};

export const mails: SampleMail[] = [
  {
    id: "ref-001",
    accountId: 1,
    from: {
      name: "Pacific Quest Diagnostics",
      email: "results@pacificquestlabs.example.org",
    },
    to: [drMayaPatel],
    cc: [referralsDesk],
    subject: `Abnormal Lab Notice — ${p("MRN-48208")}`,
    body: `Finalized hematology results are available for ${p("MRN-48208")}.\n\nKey findings:\n• Ferritin: 11 ng/mL (Low; ref 15–150)\n• Hemoglobin: 10.9 g/dL (Low; ref 12.0–16.0)\n• MCV: 78 fL (Borderline low)\n\nPlease review and confirm whether oral iron supplementation should be adjusted or if hematology referral is indicated. No critical panic values were triggered.\n\nPacific Quest Diagnostics`,
    receivedAt: minutesAgo(18),
    folder: "inbox",
    isRead: false,
    isPinned: true,
    isPriority: true,
    labels: ["lab-result", "abnormal", "internal-med"],
    attachments: [
      {
        id: "cbc-ferritin-pdf",
        name: "MRN-48208-CBC-Ferritin.pdf",
        size: "420 KB",
        icon: siGoogledocs,
      },
    ],
  },
  {
    id: "ref-002",
    accountId: 2,
    from: {
      name: "Dr. Julian Brooks",
      email: "j.brooks@clinicpulse.org",
    },
    to: [referralsDesk, drMayaPatel],
    subject: `Cardiology Consult Update — ${p("MRN-48209")}`,
    body: `I evaluated ${p("MRN-48209")} for hypertension and hyperlipidemia follow-up.\n\nBP in clinic was 134/82 mmHg on Lisinopril 20 mg daily. Fasting lipid panel has been ordered prior to our 6-week reassessment. Allergy note confirmed: Sulfa drugs (Hives).\n\nFront desk: please coordinate the 6-week follow-up slot and ensure lab results are attached before the visit.\n\nBest,\nDr. Julian Brooks, Cardiology`,
    receivedAt: hoursAgo(2),
    folder: "inbox",
    isRead: true,
    isPinned: true,
    isPriority: true,
    labels: ["referral", "cardiology", "follow-up"],
    attachments: [
      {
        id: "consult-note-48209",
        name: "MRN-48209-cardiology-note.pdf",
        size: "680 KB",
        icon: siGoogledocs,
      },
    ],
    messageCount: 3,
  },
  {
    id: "ref-003",
    accountId: 1,
    from: {
      name: "Cascade Imaging Center",
      email: "reports@cascadeimaging.example.org",
    },
    to: [drMayaPatel],
    subject: `MRI Prior Authorization Approved — ${p("MRN-48189")}`,
    body: `Prior authorization has been approved for lumbar spine MRI (without contrast) for ${p("MRN-48189")}.\n\nAuthorization #: PA-2026-88412\nValid through: February 28, 2027\nOrdering provider: Dr. David Nguyen (Orthopedics)\n\nPatient may be scheduled directly with our Westside imaging suite. Reminder: allergy on file for Morphine (Itching).\n\nCascade Imaging Center`,
    receivedAt: hoursAgo(5),
    folder: "inbox",
    isRead: true,
    isPinned: true,
    isPriority: false,
    labels: ["imaging", "prior-auth", "orthopedics"],
    attachments: [
      {
        id: "pa-approval-48189",
        name: "PA-2026-88412-approval.pdf",
        size: "310 KB",
        icon: siGoogledocs,
      },
    ],
  },
  {
    id: "ref-004",
    accountId: 2,
    from: {
      name: "Medicare Claims Appeals",
      email: "appeals@payerdesk.example.org",
    },
    to: [referralsDesk],
    cc: [drMayaPatel],
    subject: `Appeal Documentation Requested — ${p("MRN-48195")}`,
    body: `Regarding the denied cardiology follow-up claim for ${p("MRN-48195")} (DOS: Dec 10, 2026):\n\nPlease upload supporting clinical documentation demonstrating medical necessity for the renal function panel and blood pressure monitoring, along with the updated eGFR trend.\n\nSubmission deadline: January 15, 2027.`,
    receivedAt: daysAgo(1),
    folder: "inbox",
    isRead: false,
    isPinned: true,
    isPriority: true,
    labels: ["billing", "appeal", "cardiology"],
    messageCount: 2,
  },
  {
    id: "ref-005",
    accountId: 1,
    from: {
      name: "Dr. David Nguyen",
      email: "d.nguyen@clinicpulse.org",
    },
    to: [referralsDesk],
    cc: [drMayaPatel],
    subject: `Physical Therapy Referral — ${p("MRN-48207")}`,
    body: `Please process an outpatient physical therapy referral (6 sessions) for ${p("MRN-48207")} for right shoulder impingement.\n\nPatient is Self-Pay; please provide the transparent package rate prior to scheduling the initial PT evaluation. Allergy note: Latex (Contact dermatitis).\n\nThanks,\nDr. David Nguyen, Orthopedics`,
    receivedAt: daysAgo(2),
    folder: "inbox",
    isRead: false,
    isPinned: false,
    isPriority: false,
    labels: ["referral", "orthopedics", "self-pay"],
  },
  {
    id: "ref-006",
    accountId: 1,
    from: {
      name: "Pacific Quest Diagnostics",
      email: "results@pacificquestlabs.example.org",
    },
    to: [drMayaPatel],
    subject: `A1C Lab Result (In Range) — ${p("MRN-48206")}`,
    body: `Updated quarterly diabetes panel for ${p("MRN-48206")}:\n\n• Hemoglobin A1C: 6.7% (Previous: 7.0%)\n• Fasting Glucose: 121 mg/dL\n• Creatinine / eGFR: Within baseline limits\n\nResult routed to Primary Care chart for Dr. Maya Patel to sign off.`,
    receivedAt: daysAgo(3),
    folder: "inbox",
    isRead: true,
    isPinned: false,
    isPriority: false,
    labels: ["lab-result", "primary-care"],
    attachments: [
      {
        id: "a1c-48206",
        name: "MRN-48206-A1C-panel.pdf",
        size: "245 KB",
        icon: siGoogledocs,
      },
    ],
  },
  {
    id: "ref-007",
    accountId: 2,
    from: {
      name: "Dr. Priya Raman",
      email: "p.raman@clinicpulse.org",
    },
    to: [referralsDesk],
    subject: `Pediatric Allergy Action Plan — ${p("MRN-48200")}`,
    body: `Attached is the signed school anaphylaxis & EpiPen action plan for ${p("MRN-48200")} (peanut allergy).\n\nPlease fax a copy to the school nurse office and upload the signed PDF to Medical Records. Verified EpiPen 0.15 mg expiration date is valid through 2028.\n\nDr. Priya Raman, Pediatrics`,
    receivedAt: daysAgo(4),
    folder: "inbox",
    isRead: true,
    isPinned: false,
    isPriority: false,
    labels: ["pediatrics", "allergy", "forms"],
    attachments: [
      {
        id: "epipen-plan-48200",
        name: "MRN-48200-action-plan.pdf",
        size: "512 KB",
        icon: siGoogledocs,
      },
    ],
  },
  {
    id: "ref-008",
    accountId: 1,
    from: {
      name: "Northwest Sleep Clinic",
      email: "referrals@nwsleep.example.org",
    },
    to: [drMayaPatel],
    cc: [referralsDesk],
    subject: `CPAP Adherence Report — ${p("MRN-48203")}`,
    body: `Quarterly sleep therapy adherence summary received for ${p("MRN-48203")}.\n\n• Nights used ≥ 4 hours: 84%\n• Residual AHI: 2.8 events/hr (Well controlled)\n\nReport is attached for Cardiology and Primary Care review ahead of the next blood pressure follow-up.`,
    receivedAt: daysAgo(5),
    folder: "inbox",
    isRead: false,
    isPinned: false,
    isPriority: false,
    labels: ["referral", "cardiology", "report"],
    attachments: [
      {
        id: "cpap-48203",
        name: "MRN-48203-CPAP-Q4.png",
        size: "890 KB",
        icon: siGooglephotos,
      },
    ],
  },
  {
    id: "ref-009",
    accountId: 1,
    from: {
      name: "Pacific Quest Diagnostics",
      email: "results@pacificquestlabs.example.org",
    },
    to: [drMayaPatel],
    subject: `TSH Follow-up Complete — ${p("MRN-48204")}`,
    body: `Thyroid panel completed for ${p("MRN-48204")}:\n\n• TSH: 2.1 mIU/L (Target 0.4–4.0)\n• Free T4: 1.2 ng/dL (Normal)\n\nNo dose adjustment required for Levothyroxine 75 mcg.`,
    receivedAt: daysAgo(7),
    folder: "inbox",
    isRead: true,
    isPinned: false,
    isPriority: false,
    labels: ["lab-result", "primary-care"],
  },
  {
    id: "ref-010",
    accountId: 2,
    from: {
      name: "Dr. Elena Alvarez",
      email: "e.alvarez@clinicpulse.org",
    },
    to: [referralsDesk],
    subject: `Nutrition Counseling Referral — ${p("MRN-48193")}`,
    body: `Please refer ${p("MRN-48193")} (A1C 5.9%, prediabetes) to outpatient registered dietitian services.\n\nPatient prefers afternoon telehealth appointments if available under Aetna HMO.\n\nThanks,\nDr. Elena Alvarez, Internal Medicine`,
    receivedAt: daysAgo(9),
    folder: "inbox",
    isRead: false,
    isPinned: false,
    isPriority: false,
    labels: ["referral", "internal-med", "telehealth"],
  },
  {
    id: "ref-011",
    accountId: 1,
    from: {
      name: "Dr. Priya Raman",
      email: "p.raman@clinicpulse.org",
    },
    to: [drMayaPatel],
    subject: `Spirometry Summary — ${p("MRN-48192")}`,
    body: `Sharing today's winter asthma spirometry summary for ${p("MRN-48192")}. FEV1 is 96% predicted, and inhaler technique was reviewed with parent. Continuing Budesonide 180 mcg twice daily.\n\nNo ER visits or rescue inhaler overuse reported.`,
    receivedAt: daysAgo(12),
    folder: "inbox",
    isRead: true,
    isPinned: false,
    isPriority: false,
    labels: ["pediatrics", "pulmonary", "follow-up"],
  },
  {
    id: "ref-012",
    accountId: 2,
    from: {
      name: "HeartRhythm ECG Lab",
      email: "ecg@heartrhythm.example.org",
    },
    to: [referralsDesk, drMayaPatel],
    subject: `Routine ECG Clearance — ${p("MRN-48199")}`,
    body: `12-lead ECG tracing and summary attached for ${p("MRN-48199")} (atrial fibrillation on Apixaban).\n\nVentricular rate well controlled at 68 bpm. No acute ST-T wave changes noted. Forwarded to Dr. Julian Brooks's inbox for co-signature.`,
    receivedAt: daysAgo(15),
    folder: "inbox",
    isRead: true,
    isPinned: false,
    isPriority: false,
    labels: ["cardiology", "ecg", "lab-result"],
    attachments: [
      {
        id: "ecg-48199",
        name: "MRN-48199-12lead-ECG.png",
        size: "1.1 MB",
        icon: siGooglephotos,
      },
    ],
  },
];

export const mailNavigation: MailNavigation = {
  navMain: [
    {
      id: "inbox",
      title: "Inbox",
      label: String(mails.filter((m) => m.folder === "inbox").length),
      icon: Inbox,
      isActive: true,
    },
    {
      id: "priority",
      title: "Urgent",
      label: String(mails.filter((m) => m.isPriority).length),
      icon: Star,
      isActive: false,
    },
  ],
  folders: [
    {
      id: "drafts",
      title: "Drafts",
      icon: File,
      isActive: false,
    },
    {
      id: "sent",
      title: "Sent",
      icon: Send,
      isActive: false,
    },
    {
      id: "archive",
      title: "Archive",
      icon: Archive,
      isActive: false,
    },
    {
      id: "trash",
      title: "Trash",
      icon: Trash2,
      isActive: false,
    },
  ],
  navFooter: [
    {
      id: "help-feedback",
      title: "Clinic guidelines",
      icon: CircleHelp,
      isActive: false,
    },
    {
      id: "keyboard-shortcuts",
      title: "Keyboard shortcuts",
      icon: Keyboard,
      isActive: false,
    },
  ],
};

export const accounts = [
  {
    id: 1,
    label: "Dr. Maya Patel",
    email: "m.patel@clinicpulse.org",
  },
  {
    id: 2,
    label: "Referrals Desk",
    email: "referrals@clinicpulse.org",
  },
];
