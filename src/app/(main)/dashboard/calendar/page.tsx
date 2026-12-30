import { createScreenMetadata } from "@/app/social/screen-metadata";

import { Calendar } from "./_components/calendar";

export const metadata = createScreenMetadata({
  title: "Appointments",
  description: "Schedule, reschedule, and manage clinic appointments with provider availability and conflict warnings.",
  canonical: "/dashboard/calendar",
});

export default function Page() {
  return <Calendar />;
}
