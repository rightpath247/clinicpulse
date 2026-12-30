import { createScreenMetadata } from "@/app/social/screen-metadata";

import { users } from "./_components/data";
import { Users } from "./_components/users";

export const metadata = createScreenMetadata({
  title: "Staff Accounts",
  description: "Manage ClinicPulse staff accounts, clinic roles, departments, and access statuses.",
  canonical: "/dashboard/users",
});

export default function Page() {
  return <Users users={users} />;
}
