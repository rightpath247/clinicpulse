"use client";

import * as React from "react";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const registrationValues = [28, 34, 31, 42, 39, 46, 41, 44, 53, 49, 47, 56] as const;

const registrationChartConfig = {
  registrations: {
    label: "New Patients",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

const axisMonthFormatter = new Intl.DateTimeFormat("en-US", { month: "short" });
const tooltipMonthFormatter = new Intl.DateTimeFormat("en-US", { month: "short", year: "2-digit" });

function getRollingMonthData(values: readonly number[]) {
  return values.map((registrations, index) => {
    const date = new Date(2026, 11, 1);
    date.setMonth(date.getMonth() - (values.length - 1 - index));

    return {
      date: date.toISOString(),
      registrations,
    };
  });
}

export function PatientRegistrationsChart() {
  const [range, setRange] = React.useState<"6" | "12">("12");
  const allData = React.useMemo(() => getRollingMonthData(registrationValues), []);
  const chartData = range === "6" ? allData.slice(-6) : allData;

  const totalRegistrations = chartData.reduce((sum, item) => sum + item.registrations, 0);
  const verifiedCount = Math.round(totalRegistrations * 0.86);
  const verifiedProgress = Math.round((verifiedCount / totalRegistrations) * 100);

  return (
    <Card>
      <CardHeader>
        <CardTitle>New Patient Registrations</CardTitle>
        <CardAction>
          <Select value={range} onValueChange={(v) => setRange(v as "6" | "12")}>
            <SelectTrigger size="sm" className="min-w-40">
              <SelectValue placeholder="Select range" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="6">Last 6 months</SelectItem>
                <SelectItem value="12">Last 12 months</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <ChartContainer config={registrationChartConfig} className="h-72 w-full lg:col-span-8">
            <BarChart data={chartData} margin={{ left: 0, right: 0, top: 0, bottom: 0 }} barSize={38}>
              <defs>
                <pattern
                  id="patients-registration-pattern"
                  width="4"
                  height="4"
                  patternUnits="userSpaceOnUse"
                  patternTransform="rotate(45)"
                >
                  <rect width="6" height="6" fill="var(--color-registrations)" fillOpacity="0.15" />
                  <line
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="6"
                    stroke="var(--color-registrations)"
                    strokeWidth="1.25"
                    strokeOpacity="0.40"
                  />
                </pattern>
              </defs>
              <CartesianGrid vertical={false} strokeDasharray="0" />
              <XAxis
                dataKey="date"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
                tickFormatter={(value) => axisMonthFormatter.format(new Date(String(value)))}
              />
              <YAxis hide />
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    hideIndicator
                    labelFormatter={(value) => tooltipMonthFormatter.format(new Date(String(value)))}
                  />
                }
              />
              <Bar
                dataKey="registrations"
                fill="url(#patients-registration-pattern)"
                radius={[8, 8, 0, 0]}
                stroke="var(--color-registrations)"
                strokeOpacity={0.5}
                strokeWidth={0.5}
              />
            </BarChart>
          </ChartContainer>

          <div className="flex flex-col gap-5 rounded-lg p-4 lg:col-span-4">
            <div className="flex flex-col gap-1">
              <div className="text-4xl leading-none font-medium tabular-nums">
                {totalRegistrations} <span className="text-muted-foreground text-lg font-normal">patients</span>
              </div>
              <p className="text-muted-foreground text-sm">
                Total new patients registered over the last {range} months.
              </p>
            </div>

            <div className="border-border/60 flex flex-col gap-3 rounded-lg border p-3">
              <div className="text-muted-foreground text-[11px] tracking-widest uppercase">Intake Completion</div>

              <div className="flex flex-col gap-1.5">
                <div className="text-2xl leading-none font-medium tabular-nums">
                  {verifiedCount} <span className="text-muted-foreground text-sm font-normal">verified</span>
                </div>
                <p className="text-muted-foreground text-sm">
                  {verifiedProgress}% completed insurance and consent verification.
                </p>
              </div>

              <div className="flex flex-col gap-2 pt-0.5">
                <Progress
                  value={verifiedProgress}
                  className="bg-chart-2/12 *:data-[slot='progress-indicator']:bg-chart-2 h-2.5"
                />
                <div className="flex items-center justify-between text-xs">
                  <div className="font-medium tabular-nums">{verifiedCount} verified</div>
                  <div className="text-muted-foreground tabular-nums">{totalRegistrations} registered</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
