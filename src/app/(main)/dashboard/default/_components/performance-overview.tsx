"use client";

import { addDays, endOfToday, format, getDay, parseISO, subDays } from "date-fns";
import { Area, CartesianGrid, ComposedChart, Line, XAxis } from "recharts";

import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const TOTAL_DAYS = 90;
const endDate = endOfToday();
const startDate = subDays(endDate, TOTAL_DAYS - 1);

// Weekday pattern (Mon-Fri slightly higher mid-week, Sat-Sun reduced hours) with a smooth upward trend.
const weekdayFactor = [0.3, 1.0, 1.08, 1.04, 0.98, 0.92, 0.38] as const;

const chartData = Array.from({ length: TOTAL_DAYS }, (_, index) => {
  const date = addDays(startDate, index);
  const dayOfWeek = getDay(date);
  const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

  // Smooth seasonal/growth curve across the 90-day window.
  const trend = 78 + (index / (TOTAL_DAYS - 1)) * 12 + Math.sin(index * 0.22) * 3;
  const scheduled = Math.round(trend * weekdayFactor[dayOfWeek] + Math.cos(index * 0.65) * (isWeekend ? 2 : 3));

  // Completed visits are always <= scheduled visits (typically 91%-97% completion).
  const completionRate = isWeekend ? 0.95 : 0.94 + Math.sin(index * 0.45) * 0.025;
  const completed = Math.min(scheduled, Math.max(0, Math.round(scheduled * completionRate)));

  // Follow-ups are a realistic subset of completed visits (roughly 30%-38%).
  const followUpRate = 0.34 + Math.cos(index * 0.33) * 0.035;
  const followUps = Math.min(completed, Math.round(completed * followUpRate));

  return {
    date: format(date, "yyyy-MM-dd"),
    newCustomers: scheduled,
    activeAccounts: completed,
    returningUsers: followUps,
  };
});

const chartConfig = {
  newCustomers: {
    label: "Scheduled Visits",
    color: "var(--chart-1)",
  },
  activeAccounts: {
    label: "Completed Visits",
    color: "var(--chart-2)",
  },
  returningUsers: {
    label: "Follow-ups",
    color: "var(--chart-3)",
  },
} satisfies ChartConfig;

export function PerformanceOverview() {
  return (
    <Card className="@container/card">
      <CardHeader>
        <CardTitle className="leading-none">Patient Visit Activity</CardTitle>
        <CardDescription>
          <span className="hidden @[540px]/card:block">Clinic visit volume for the last 3 months</span>
          <span className="@[540px]/card:hidden">Last 3 months</span>
        </CardDescription>
        <CardAction className="flex items-center gap-2">
          <Select defaultValue="quarter">
            <SelectTrigger size="sm" className="w-28">
              <SelectValue placeholder="3 months" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Period</SelectLabel>
                <SelectItem value="quarter">3 months</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>

          <Select defaultValue="all">
            <SelectTrigger size="sm" className="w-36">
              <SelectValue placeholder="All departments" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Departments</SelectLabel>
                <SelectItem value="all">All departments</SelectItem>
                <SelectItem value="primary">Primary Care</SelectItem>
                <SelectItem value="cardiology">Cardiology</SelectItem>
                <SelectItem value="pediatrics">Pediatrics</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>

          <Button variant="outline" size="sm">
            View report
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent>
        <ChartContainer config={chartConfig} className="aspect-auto h-80 w-full">
          <ComposedChart data={chartData} margin={{ top: 0 }}>
            <defs>
              <linearGradient id="fillNewCustomers" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-newCustomers)" stopOpacity={0.36} />
                <stop offset="95%" stopColor="var(--color-newCustomers)" stopOpacity={0.04} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} strokeOpacity={0.5} />

            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={48}
              tickFormatter={(value) =>
                parseISO(value).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })
              }
            />

            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  className="w-50"
                  indicator="line"
                  labelFormatter={(value) => format(parseISO(value), "d MMMM yyyy")}
                />
              }
            />
            <ChartLegend verticalAlign="top" content={<ChartLegendContent className="mb-5 justify-end" />} />

            <Area
              dataKey="newCustomers"
              type="natural"
              fill="url(#fillNewCustomers)"
              stroke="var(--color-newCustomers)"
              strokeWidth={1.25}
              dot={false}
              fillOpacity={1}
            />
            <Line
              dataKey="activeAccounts"
              type="natural"
              stroke="var(--color-activeAccounts)"
              strokeWidth={1.4}
              dot={false}
            />
            <Line
              dataKey="returningUsers"
              type="natural"
              stroke="var(--color-returningUsers)"
              strokeWidth={1.2}
              dot={false}
            />
          </ComposedChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
