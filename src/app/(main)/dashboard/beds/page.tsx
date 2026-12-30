import type { Metadata } from "next";

import { BedMap } from "./_components/bed-map";

export const metadata: Metadata = {
  title: "Bed Map",
  description: "Real-time ward bed availability across Available, Occupied, and Cleaning statuses.",
};

export default function BedsPage() {
  return <BedMap />;
}
