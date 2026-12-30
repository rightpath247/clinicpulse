import { Save, Send } from "lucide-react";

import { createScreenMetadata } from "@/app/social/screen-metadata";
import { Button } from "@/components/ui/button";

import { Invoice } from "./_components/invoice";

export const metadata = createScreenMetadata({
  title: "Claims & Invoices",
  description: "Generate patient statements with services, insurance coverage, copay, and balance due.",
  canonical: "/dashboard/invoice",
});

export default function Page() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl leading-none font-medium tracking-tight">Claims &amp; Patient Statements</h1>
          <p className="text-muted-foreground text-sm">
            Build itemized patient statements with insurance coverage, copay, and balance due.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button type="button" variant="outline">
            <Save data-icon="inline-start" />
            Save Claim Draft
          </Button>
          <Button type="button">
            <Send data-icon="inline-start" />
            Send Statement
          </Button>
        </div>
      </div>

      <Invoice />
    </div>
  );
}
