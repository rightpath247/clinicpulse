import { Suspense } from "react";

import { createScreenMetadata } from "@/app/social/screen-metadata";

import { initialBoard } from "./_components/data";
import { Kanban } from "./_components/kanban";

export const metadata = createScreenMetadata({
  title: "Triage Board",
  description: "Track patients moving through Waiting, Triage, With doctor, Observation, and Discharged stages.",
  canonical: "/dashboard/kanban",
});

export default function Page() {
  return (
    <div data-content-padding="false">
      <Suspense fallback={null}>
        <Kanban initialBoard={initialBoard} />
      </Suspense>
    </div>
  );
}
