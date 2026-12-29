import type { Metadata } from "next";

import { APP_CONFIG } from "../../config/app-config";
import { type ScreenIconName, screenGroups } from "../(external)/_components/screens/screen-groups";

export const imageSizes = {
  "og.png": { width: 1200, height: 630 },
  "x.png": { width: 1200, height: 600 },
};

const homepageImageAlt =
  "ClinicPulse — Healthcare & Clinic Operations Dashboard for patient registry, scheduling, clinical monitoring, billing, and administration.";

function socialImage(file: keyof typeof imageSizes, url: string, alt: string) {
  return { ...imageSizes[file], url, type: "image/png", alt };
}

export const socialMetadata = {
  openGraph: {
    type: "website",
    siteName: APP_CONFIG.name,
    locale: "en_US",
    // Next.js resolves "./" against the current page path.
    url: "./",
    images: [socialImage("og.png", "/opengraph-image.png", homepageImageAlt)],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@clinicpulse",
    images: [socialImage("x.png", "/twitter-image.png", homepageImageAlt)],
  },
} satisfies Metadata;

type Headline = [
  before: string,
  after: string,
  fontSize: number,
  accent: "blue" | "violet" | "emerald" | "rose" | "orange" | "zinc",
];

// Split at the illustration. Sizes use Geist SemiBold advances to fit the full row within 1060px.
const headlines = {
  default: ["Clinic", "Overview", 108, "blue"],
  patients: ["Patient", "Registry", 116, "violet"],
  finance: ["Revenue", "Cycle", 112, "emerald"],
  analytics: ["Clinic", "Analytics", 108, "blue"],
  productivity: ["Daily", "Queue", 120, "emerald"],
  infrastructure: ["Clinic", "Systems", 112, "zinc"],
  "file-manager": ["Medical", "Records", 120, "blue"],
  "patient-monitoring": ["Patient", "Monitoring", 109, "rose"],
  hr: ["Staff", "Directory", 120, "violet"],
  mail: ["Referral", "Inbox", 126, "blue"],
  chat: ["Care Team", "Chat", 116, "blue"],
  calendar: ["Appointment", "Calendar", 102, "rose"],
  kanban: ["Triage", "Board", 126, "violet"],
  tasks: ["Clinical", "Tasks", 126, "violet"],
  invoice: ["Claims &", "Invoices", 118, "orange"],
  profile: ["Staff", "Profile", 126, "orange"],
  users: ["Staff", "Accounts", 122, "blue"],
  roles: ["Roles &", "Permissions", 102, "violet"],
  "login-branded": ["Branded", "Login", 134, "zinc"],
  "signup-branded": ["Branded", "Signup", 124, "violet"],
} satisfies Record<ScreenIconName, Headline>;

type Screen = (typeof screenGroups)[number]["screens"][number];

export const screenCards = screenGroups
  .flatMap<Screen>(({ screens }) => screens)
  .map(({ href, icon }) => {
    const [before, after, fontSize, accent] = headlines[icon];
    return { href, icon, before, after, fontSize, accent };
  });

export type ScreenCard = (typeof screenCards)[number];

type ScreenMetadata = {
  title: string;
  description: string;
  canonical: ScreenCard["href"];
};

export function createScreenMetadata({ title, description, canonical }: ScreenMetadata): Metadata {
  const card = screenCards.find(({ href }) => href === canonical);
  if (!card) throw new Error(`Missing social image for ${canonical}`);

  const alt = `${APP_CONFIG.name} — ${card.before} ${card.after} with shadcn/ui`;
  const image = (file: keyof typeof imageSizes) => socialImage(file, `/social/${card.icon}/${file}`, alt);

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { ...socialMetadata.openGraph, url: canonical, images: [image("og.png")] },
    twitter: { ...socialMetadata.twitter, images: [image("x.png")] },
  };
}
