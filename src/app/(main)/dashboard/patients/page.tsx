import { createScreenMetadata } from "@/app/social/screen-metadata";
import { patients } from "@/data/patients";

import { PatientKpiCards } from "./_components/patient-kpi-cards";
import { PatientRegistrationsChart } from "./_components/patient-registrations-chart";
import { PatientRegistryWorkspace } from "./_components/patient-registry-workspace";

export const metadata = createScreenMetadata({
  title: "Patient Registry",
  description: "Search patient records, track registrations, and review complete clinical profiles.",
  canonical: "/dashboard/patients",
});

export default function PatientsPage() {
  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <PatientKpiCards patients={patients} />
      <PatientRegistrationsChart />
      <PatientRegistryWorkspace patients={patients} />
    </div>
  );
}
