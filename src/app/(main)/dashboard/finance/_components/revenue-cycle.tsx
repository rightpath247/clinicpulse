"use client";

import * as React from "react";

import {
  AlertTriangle,
  Banknote,
  Clock3,
  Download,
  FileCheck2,
  RotateCw,
  Settings2,
  TrendingUp,
} from "lucide-react";
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, XAxis, YAxis } from "recharts";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { PatientRecord } from "@/data/patients";

type ClaimStage = "Draft" | "Submitted" | "Denied" | "Paid";

interface ClaimRecord {
  id: string;
  patientId: string;
  patientName: string;
  payer: string;
  serviceDate: string;
  amount: number;
  stage: ClaimStage;
  reason?: string;
}

const arAgingData = [
  { bucket: "0–30 days", amount: 42800 },
  { bucket: "31–60 days", amount: 18450 },
  { bucket: "61–90 days", amount: 9120 },
  { bucket: "90+ days", amount: 4860 },
];

const arChartConfig = {
  amount: {
    label: "AR Balance ($)",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

const payerMixData = [
  { payer: "BlueCross PPO", value: 46072, share: 31, color: "var(--chart-1)" },
  { payer: "Medicare Part B", value: 34183, share: 23, color: "var(--chart-2)" },
  { payer: "UnitedHealth", value: 25265, share: 17, color: "var(--chart-3)" },
  { payer: "Aetna HMO", value: 19321, share: 13, color: "var(--chart-4)" },
  { payer: "Cigna / Medicaid / Self-Pay", value: 23779, share: 16, color: "var(--chart-5)" },
];

const payerChartConfig = {
  value: {
    label: "Collections ($)",
  },
} satisfies ChartConfig;

const denialReasons = [
  { reason: "Missing prior authorization", count: 9, amount: 4280, pct: 34 },
  { reason: "Insufficient clinical documentation", count: 6, amount: 3150, pct: 25 },
  { reason: "Coding mismatch (CPT / ICD-10)", count: 5, amount: 2490, pct: 20 },
  { reason: "Eligibility / coverage expired", count: 3, amount: 1620, pct: 13 },
  { reason: "Duplicate submission", count: 2, amount: 980, pct: 8 },
];

function stageBadgeVariant(stage: ClaimStage): "default" | "secondary" | "destructive" | "outline" {
  switch (stage) {
    case "Paid":
      return "secondary";
    case "Denied":
      return "destructive";
    case "Submitted":
      return "default";
    case "Draft":
      return "outline";
  }
}

export function RevenueCycle({
  formattedDate,
  patients,
}: {
  readonly formattedDate: string;
  readonly patients: readonly PatientRecord[];
}) {
  const [stageFilter, setStageFilter] = React.useState<"all" | ClaimStage>("all");

  const claims: ClaimRecord[] = React.useMemo(
    () =>
      patients.slice(0, 14).map((p, index) => {
        const digits = Number(p.id.replace(/\D/g, "")) || index + 1;
        const amount = 180 + (digits % 7) * 65 + (p.department === "Cardiology" ? 140 : 0);
        let stage: ClaimStage = "Paid";
        let reason: string | undefined;

        if (p.billing === "Denied") {
          stage = "Denied";
          reason = index % 2 === 0 ? "Missing prior authorization" : "Insufficient clinical documentation";
        } else if (p.billing === "Pending") {
          stage = index % 3 === 0 ? "Draft" : "Submitted";
        } else if (p.billing === "Self-Pay") {
          stage = index % 2 === 0 ? "Submitted" : "Paid";
        }

        return {
          id: `CLM-${4100 + index}`,
          patientId: p.id,
          patientName: p.name,
          payer: p.plan,
          serviceDate: p.joined,
          amount,
          stage,
          reason,
        };
      }),
    [patients],
  );

  const pipelineCounts = {
    Draft: claims.filter((c) => c.stage === "Draft").length,
    Submitted: claims.filter((c) => c.stage === "Submitted").length,
    Denied: claims.filter((c) => c.stage === "Denied").length,
    Paid: claims.filter((c) => c.stage === "Paid").length,
  };

  const visibleClaims = stageFilter === "all" ? claims : claims.filter((c) => c.stage === stageFilter);
  const totalAr = arAgingData.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="flex flex-col gap-4">
      <div className="space-y-1">
        <h1 className="text-3xl tracking-tight">Revenue Cycle</h1>
        <p className="text-muted-foreground text-sm">{formattedDate}</p>
      </div>

      <Tabs defaultValue="overview" className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <TabsList variant="line">
            <TabsTrigger value="overview">Dashboard</TabsTrigger>
            <TabsTrigger value="pipeline">Claim Pipeline</TabsTrigger>
            <TabsTrigger value="payers">Payer Mix</TabsTrigger>
          </TabsList>

          <div className="flex flex-wrap items-center gap-3">
            <div className="text-muted-foreground flex items-center gap-1.5 text-xs">
              <RotateCw className="size-4" />
              <span>Synced with Clinic Overview</span>
            </div>
            <Button size="sm" variant="outline">
              <Settings2 />
              Payer rules
            </Button>
            <Button size="sm" variant="outline">
              <Download data-icon="inline-start" />
              Export
            </Button>
          </div>
        </div>

        <TabsContent value="overview" className="flex flex-col gap-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <Card>
              <CardHeader>
                <CardDescription className="flex items-center gap-1.5">
                  <Banknote className="size-4" />
                  Monthly Collections
                </CardDescription>
                <CardTitle className="flex items-center gap-2 text-3xl tabular-nums">
                  $148,620
                  <Badge>
                    <TrendingUp className="size-3" />
                    +9.4%
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground text-xs">
                Matches Clinic Overview collections total
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardDescription className="flex items-center gap-1.5">
                  <Clock3 className="size-4" />
                  Total Accounts Receivable
                </CardDescription>
                <CardTitle className="text-3xl tabular-nums">${totalAr.toLocaleString()}</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground text-xs">Avg Days in AR: 28.4 days</CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardDescription className="flex items-center gap-1.5">
                  <FileCheck2 className="size-4" />
                  Clean Claim Rate
                </CardDescription>
                <CardTitle className="text-3xl tabular-nums">94.8%</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground text-xs">First-pass acceptance target: 95%</CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardDescription className="flex items-center gap-1.5">
                  <AlertTriangle className="size-4" />
                  Active Denials
                </CardDescription>
                <CardTitle className="flex items-center gap-2 text-3xl tabular-nums">
                  {pipelineCounts.Denied}
                  <Badge variant="destructive">Needs appeal</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground text-xs">$12,520 awaiting documentation</CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
            <Card className="xl:col-span-7">
              <CardHeader>
                <CardTitle>Accounts Receivable Aging</CardTitle>
                <CardDescription>Outstanding insurance and patient balances by aging bucket.</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={arChartConfig} className="h-72 w-full">
                  <BarChart data={arAgingData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="bucket" tickLine={false} axisLine={false} tickMargin={8} />
                    <YAxis tickLine={false} axisLine={false} tickFormatter={(v) => `$${Math.round(v / 1000)}k`} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="amount" fill="var(--color-amount)" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card className="xl:col-span-5">
              <CardHeader>
                <CardTitle>Claim Pipeline</CardTitle>
                <CardDescription>Current claim distribution across submission stages.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {(["Draft", "Submitted", "Denied", "Paid"] as ClaimStage[]).map((stage) => {
                  const count = pipelineCounts[stage];
                  const pct = claims.length ? Math.round((count / claims.length) * 100) : 0;

                  return (
                    <div key={stage} className="space-y-1.5">
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <Badge variant={stageBadgeVariant(stage)}>{stage}</Badge>
                        </div>
                        <span className="text-muted-foreground tabular-nums">
                          {count} claims ({pct}%)
                        </span>
                      </div>
                      <Progress value={pct} className="h-2" />
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
            <Card className="xl:col-span-6">
              <CardHeader>
                <CardTitle>Top Denial Reasons</CardTitle>
                <CardDescription>Root causes driving claim rework this month.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {denialReasons.map((item) => (
                  <div key={item.reason} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-sm">
                      <span className="truncate font-medium">{item.reason}</span>
                      <span className="text-muted-foreground shrink-0 tabular-nums">
                        {item.count} · ${item.amount.toLocaleString()}
                      </span>
                    </div>
                    <Progress value={item.pct} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="xl:col-span-6">
              <CardHeader>
                <CardTitle>Payer Mix</CardTitle>
                <CardDescription>Share of the $148,620 monthly collections by payer.</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 items-center gap-4 sm:grid-cols-2">
                <ChartContainer config={payerChartConfig} className="mx-auto aspect-square h-56">
                  <PieChart>
                    <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                    <Pie data={payerMixData} dataKey="value" nameKey="payer" innerRadius={52} outerRadius={84}>
                      {payerMixData.map((entry) => (
                        <Cell key={entry.payer} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ChartContainer>
                <div className="space-y-2.5 text-sm">
                  {payerMixData.map((item) => (
                    <div key={item.payer} className="flex items-center justify-between gap-2">
                      <span className="flex min-w-0 items-center gap-2">
                        <span className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="truncate">{item.payer}</span>
                      </span>
                      <span className="text-muted-foreground shrink-0 tabular-nums">{item.share}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="pipeline">
          <Card>
            <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle>Claims Queue</CardTitle>
                <CardDescription>Filter by stage to manage Draft, Submitted, Denied, and Paid claims.</CardDescription>
              </div>
              <Tabs value={stageFilter} onValueChange={(v) => setStageFilter(v as "all" | ClaimStage)}>
                <TabsList>
                  <TabsTrigger value="all">All</TabsTrigger>
                  <TabsTrigger value="Draft">Draft</TabsTrigger>
                  <TabsTrigger value="Submitted">Submitted</TabsTrigger>
                  <TabsTrigger value="Denied">Denied</TabsTrigger>
                  <TabsTrigger value="Paid">Paid</TabsTrigger>
                </TabsList>
              </Tabs>
            </CardHeader>
            <CardContent className="px-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader className="border-t">
                    <TableRow>
                      <TableHead className="px-4">Claim ID</TableHead>
                      <TableHead className="px-4">Patient</TableHead>
                      <TableHead className="px-4">Payer</TableHead>
                      <TableHead className="px-4">Service Date</TableHead>
                      <TableHead className="px-4">Stage</TableHead>
                      <TableHead className="px-4 text-right">Amount</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {visibleClaims.map((claim) => (
                      <TableRow key={claim.id}>
                        <TableCell className="px-4 font-mono text-xs">{claim.id}</TableCell>
                        <TableCell className="px-4">
                          <div className="font-medium">{claim.patientName}</div>
                          <div className="text-muted-foreground text-xs">{claim.patientId}</div>
                        </TableCell>
                        <TableCell className="px-4">{claim.payer}</TableCell>
                        <TableCell className="text-muted-foreground px-4 tabular-nums">{claim.serviceDate}</TableCell>
                        <TableCell className="px-4">
                          <div className="flex flex-col gap-1">
                            <Badge variant={stageBadgeVariant(claim.stage)} className="w-fit">
                              {claim.stage}
                            </Badge>
                            {claim.reason && <span className="text-muted-foreground text-xs">{claim.reason}</span>}
                          </div>
                        </TableCell>
                        <TableCell className="px-4 text-right font-medium tabular-nums">
                          ${claim.amount.toFixed(2)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payers">
          <Card>
            <CardHeader>
              <CardTitle>Payer Collection Breakdown</CardTitle>
              <CardDescription>Total monthly collections across payers: $148,620.</CardDescription>
            </CardHeader>
            <CardContent className="px-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader className="border-t">
                    <TableRow>
                      <TableHead className="px-4">Payer</TableHead>
                      <TableHead className="px-4">Share</TableHead>
                      <TableHead className="px-4 text-right">Collections</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {payerMixData.map((row) => (
                      <TableRow key={row.payer}>
                        <TableCell className="px-4 font-medium">{row.payer}</TableCell>
                        <TableCell className="px-4 tabular-nums">{row.share}%</TableCell>
                        <TableCell className="px-4 text-right font-medium tabular-nums">
                          ${row.value.toLocaleString()}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
