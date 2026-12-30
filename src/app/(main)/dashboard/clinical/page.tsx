import type { Metadata } from "next";

import { patients } from "@/data/patients";

import { ClinicalWorkspace } from "./_components/clinical-workspace";

export const metadata: Metadata = {
  title: "Clinical Workspace",
  description: "Review patient allergy alerts, vitals, lab results with abnormal flags, prescriptions, and SOAP notes.",
};

export default function ClinicalWorkspacePage() {
  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <div className="space-y-1">
        <h1 className="text-3xl leading-none tracking-tight">Clinical Workspace</h1>
        <p className="text-muted-foreground text-sm">
          Point-of-care chart review with allergy alerts, vitals, flagged lab results, prescriptions, and SOAP notes.
        </p>
      </div>
      <ClinicalWorkspace patients={patients} />
    </div>
  );
}
