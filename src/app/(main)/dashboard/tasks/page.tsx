import { createScreenMetadata } from "@/app/social/screen-metadata";

import { tasks } from "./_components/data";
import { Tasks } from "./_components/tasks";

export const metadata = createScreenMetadata({
  title: "Clinical Tasks",
  description: "Track patient follow-ups, lab reviews, and pending clinical orders.",
  canonical: "/dashboard/tasks",
});

export default function Page() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="text-3xl tracking-tight">Clinical Tasks</h2>
        <p className="text-muted-foreground">
          Follow-ups, lab reviews, and pending orders across active clinic patients.
        </p>
      </div>
      <Tasks data={tasks} />
    </div>
  );
}
