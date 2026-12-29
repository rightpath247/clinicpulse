"use client";

import { Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { patients } from "@/data/patients";

import type { RecentCustomerRow } from "./recent-customers-table/schema";
import { RecentCustomersTable } from "./recent-customers-table/table";

const patientRows: RecentCustomerRow[] = patients.map((p) => ({
  id: p.id,
  name: p.name,
  email: p.email,
  plan: p.plan,
  status: p.status,
  billing: p.billing,
  joined: p.joined,
}));

export function SubscriberOverview() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="leading-none">4,892 Patients</CardTitle>
        <CardDescription>Recent patient registrations with insurance, claim status, and care status.</CardDescription>
        <CardAction>
          <Button variant="outline" size="sm">
            <Download />
            Export
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent className="pt-0">
        <RecentCustomersTable data={patientRows} />
      </CardContent>
    </Card>
  );
}
