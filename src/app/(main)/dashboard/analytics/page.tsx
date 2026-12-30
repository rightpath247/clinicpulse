import { createScreenMetadata } from "@/app/social/screen-metadata";

import { ClinicAnalytics } from "./_components/clinic-analytics";

export const metadata = createScreenMetadata({
  title: "Clinic Analytics",
  description: "Track clinic visit volume, no-show rate, wait times, department performance, and appointment sources.",
  canonical: "/dashboard/analytics",
});

export default function Page() {
  return <ClinicAnalytics />;
}
