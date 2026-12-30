import { format } from "date-fns";

import { createScreenMetadata } from "@/app/social/screen-metadata";
import { patients } from "@/data/patients";

import { RevenueCycle } from "./_components/revenue-cycle";

export const metadata = createScreenMetadata({
  title: "Revenue Cycle",
  description: "Track clinic collections, AR aging, claim pipeline, denial reasons, and payer mix.",
  canonical: "/dashboard/finance",
});

export default function Page() {
  const formattedDate = format(new Date(), "EEEE, do MMMM yyyy");

  return <RevenueCycle formattedDate={formattedDate} patients={patients} />;
}
