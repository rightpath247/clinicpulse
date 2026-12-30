import { createScreenMetadata } from "@/app/social/screen-metadata";
import { patients } from "@/data/patients";

import { DailyQueue } from "./_components/daily-queue";

export const metadata = createScreenMetadata({
  title: "Daily Queue",
  description: "Track today’s patient check-ins, waiting times, statuses, and clinic waitlist.",
  canonical: "/dashboard/productivity",
});

export default function Page() {
  return <DailyQueue patients={patients} />;
}
