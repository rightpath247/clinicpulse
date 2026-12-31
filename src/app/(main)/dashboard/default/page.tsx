import { createScreenMetadata } from "@/app/social/screen-metadata";

import { AppointmentsOverview } from "./_components/appointments-overview";
import { MetricCards } from "./_components/metric-cards";
import { PerformanceOverview } from "./_components/performance-overview";
import { SubscriberOverview } from "./_components/subscriber-overview";

export const metadata = createScreenMetadata({
  title: "Clinic Overview",
  description: "Track clinic collections, patient intakes, visit volume, and recent patient registrations.",
  canonical: "/dashboard/default",
});

export default function Page() {
  return (
    <div className="@container/main flex flex-col gap-4 md:gap-6">
      <MetricCards />
      <AppointmentsOverview />
      <PerformanceOverview />
      <SubscriberOverview />
    </div>
  );
}
