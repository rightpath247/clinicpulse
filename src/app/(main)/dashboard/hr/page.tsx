import { createScreenMetadata } from "@/app/social/screen-metadata";

import { StaffDirectory } from "./_components/staff-directory";

export const metadata = createScreenMetadata({
  title: "Staff Directory",
  description: "View clinic doctors, nurses, billing, and front desk staff with departments, shifts, and credentials.",
  canonical: "/dashboard/hr",
});

export default function Page() {
  return <StaffDirectory />;
}
