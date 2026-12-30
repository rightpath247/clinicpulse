import { createScreenMetadata } from "@/app/social/screen-metadata";

import { Roles } from "./_components/roles";
import { roles } from "./_components/roles-table/data";

export const metadata = createScreenMetadata({
  title: "Roles & Permissions",
  description: "Manage clinic role access across Admin, Doctor, Nurse, Billing, and Front Desk.",
  canonical: "/dashboard/roles",
});

export default function Page() {
  return <Roles roles={roles} />;
}
