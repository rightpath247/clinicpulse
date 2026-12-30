"use client";

import * as React from "react";

import { Activity, CalendarCheck, Clock3, TrendingDown, TrendingUp, Users } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, XAxis, YAxis } from "recharts";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const visitTrendData = [
  { month: "Jul", visits: 1840, noShows: 96 },
  { month: "Aug", visits: 1920, noShows: 94 },
  { month: "Sep", visits: 2050, noShows: 98 },
  { month: "Oct", visits: 2180, noShows: 96 },
  { month: "Nov", visits: 2290, noShows: 99 },
  { month: "Dec", visits: 2410, noShows: 101 },
];

const visitChartConfig = {
  visits: { label: "Completed Visits", color: "var(--chart-1)" },
  noShows: { label: "No-shows", color: "var(--chart-3)" },
} satisfies ChartConfig;

const departmentPerformance = [
  { department: "Primary Care", visits: 892, completionRate: 96, avgWait: "10 min", noShowRate: "3.8%", collections: "$49,820" },
  { department: "Cardiology", visits: 468, completionRate: 95, avgWait: "14 min", noShowRate: "4.1%", collections: "$38,400" },
  { department: "Internal Medicine", visits: 432, completionRate: 94, avgWait: "13 min", noShowRate: "4.5%", collections: "$26,950" },
  { department: "Pediatrics", visits: 356, completionRate: 97, avgWait: "9 min", noShowRate: "3.4%", collections: "$19,110" },
  { department: "Orthopedics", visits: 262, completionRate: 93, avgWait: "15 min", noShowRate: "5.2%", collections: "$14,340" },
];

const deptChartConfig = {
  visits: { label: "Visits", color: "var(--chart-2)" },
} satisfies ChartConfig;

const appointmentSources = [
  { source: "Patient Portal", count: 844, share: 35, color: "var(--chart-1)" },
  { source: "Phone / Front Desk", count: 675, share: 28, color: "var(--chart-2)" },
  { source: "Specialist Referral", count: 434, share: 18, color: "var(--chart-3)" },
  { source: "Follow-up Auto", count: 289, share: 12, color: "var(--chart-4)" },
  { source: "Walk-in", count: 168, share: 7, color: "var(--chart-5)" },
];

const sourceChartConfig = {
  count: { label: "Appointments" },
} satisfies ChartConfig;

const waitTimeTrend = [
  { day: "Mon", minutes: 14 },
  { day: "Tue", minutes: 12 },
  { day: "Wed", minutes: 11 },
  { day: "Thu", minutes: 13 },
  { day: "Fri", minutes: 12 },
  { day: "Sat", minutes: 9 },
  { day: "Sun", minutes: 8 },
];

const waitChartConfig = {
  minutes: { label: "Avg Wait (min)", color: "var(--chart-4)" },
} satisfies ChartConfig;

export function ClinicAnalytics() {
  const [range, setRange] = React.useState("6m");

  return (
    <div className="flex flex-col gap-4">
      <div className="space-y-1">
        <h1 className="text-3xl tracking-tight">Clinic Analytics</h1>
        <p className="text-muted-foreground text-sm">
          Visit volume, no-show rate, average wait times, department performance, and appointment sources.
        </p>
      </div>

      <Tabs defaultValue="overview" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <TabsList className="gap-1">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="departments">Departments</TabsTrigger>
            <TabsTrigger value="sources">Sources</TabsTrigger>
          </TabsList>

          <Select value={range} onValueChange={setRange}>
            <SelectTrigger size="sm" className="w-40" aria-label="Date range">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="6m">Last 6 months</SelectItem>
                <SelectItem value="12m">Last 12 months</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <TabsContent value="overview" className="flex flex-col gap-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <Card>
              <CardHeader>
                <CardDescription className="flex items-center gap-1.5">
                  <Activity className="size-4" />
                  Monthly Visit Volume
                </CardDescription>
                <CardTitle className="flex items-center gap-2 text-3xl tabular-nums">
                  2,410
                  <Badge>
                    <TrendingUp className="size-3" />
                    +5.2%
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground text-xs">Across all 5 clinic departments</CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardDescription className="flex items-center gap-1.5">
                  <CalendarCheck className="size-4" />
                  No-Show Rate
                </CardDescription>
                <CardTitle className="flex items-center gap-2 text-3xl tabular-nums">
                  4.2%
                  <Badge variant="outline">
                    <TrendingDown className="size-3" />
                    -1.3%
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground text-xs">
                Consistent with Clinic Overview (target &lt; 6.0%)
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardDescription className="flex items-center gap-1.5">
                  <Clock3 className="size-4" />
                  Average Wait Time
                </CardDescription>
                <CardTitle className="flex items-center gap-2 text-3xl tabular-nums">
                  12 min
                  <Badge variant="secondary">-2 min</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground text-xs">Check-in to exam room entry</CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardDescription className="flex items-center gap-1.5">
                  <Users className="size-4" />
                  Active Patients
                </CardDescription>
                <CardTitle className="text-3xl tabular-nums">4,892</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground text-xs">Collections: $148,620 this month</CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
            <Card className="xl:col-span-7">
              <CardHeader>
                <CardTitle>Visit Volume Trend</CardTitle>
                <CardDescription>Completed visits compared against missed appointments.</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={visitChartConfig} className="h-72 w-full">
                  <BarChart data={visitTrendData}>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
                    <YAxis tickLine={false} axisLine={false} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="visits" fill="var(--color-visits)" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="noShows" fill="var(--color-noShows)" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card className="xl:col-span-5">
              <CardHeader>
                <CardTitle>Average Wait Time by Day</CardTitle>
                <CardDescription>Minutes from patient check-in to provider rooming.</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={waitChartConfig} className="h-72 w-full">
                  <LineChart data={waitTimeTrend}>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} />
                    <YAxis tickLine={false} axisLine={false} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Line type="monotone" dataKey="minutes" stroke="var(--color-minutes)" strokeWidth={2} dot />
                  </LineChart>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
            <Card className="xl:col-span-7">
              <CardHeader>
                <CardTitle>Department Performance</CardTitle>
                <CardDescription>Visits, wait times, no-show rates, and monthly collections.</CardDescription>
              </CardHeader>
              <CardContent className="px-0">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader className="border-t">
                      <TableRow>
                        <TableHead className="px-4">Department</TableHead>
                        <TableHead className="px-4">Visits</TableHead>
                        <TableHead className="px-4">Completion</TableHead>
                        <TableHead className="px-4">Avg Wait</TableHead>
                        <TableHead className="px-4">No-show</TableHead>
                        <TableHead className="px-4 text-right">Collections</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {departmentPerformance.map((row) => (
                        <TableRow key={row.department}>
                          <TableCell className="px-4 font-medium">{row.department}</TableCell>
                          <TableCell className="px-4 tabular-nums">{row.visits}</TableCell>
                          <TableCell className="px-4">
                            <div className="flex items-center gap-2">
                              <Progress value={row.completionRate} className="h-2 w-16" />
                              <span className="text-muted-foreground text-xs tabular-nums">{row.completionRate}%</span>
                            </div>
                          </TableCell>
                          <TableCell className="px-4 tabular-nums">{row.avgWait}</TableCell>
                          <TableCell className="px-4 tabular-nums">{row.noShowRate}</TableCell>
                          <TableCell className="px-4 text-right font-medium tabular-nums">{row.collections}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>

            <Card className="xl:col-span-5">
              <CardHeader>
                <CardTitle>Appointment Sources</CardTitle>
                <CardDescription>How patients booked their visits this month.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ChartContainer config={sourceChartConfig} className="mx-auto aspect-square h-48">
                  <PieChart>
                    <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                    <Pie data={appointmentSources} dataKey="count" nameKey="source" innerRadius={48} outerRadius={78}>
                      {appointmentSources.map((entry) => (
                        <Cell key={entry.source} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ChartContainer>
                <div className="space-y-2 text-sm">
                  {appointmentSources.map((item) => (
                    <div key={item.source} className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-2">
                        <span className="size-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                        <span>{item.source}</span>
                      </span>
                      <span className="text-muted-foreground tabular-nums">
                        {item.count} ({item.share}%)
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="departments">
          <Card>
            <CardHeader>
              <CardTitle>Visits by Department</CardTitle>
              <CardDescription>Total monthly visit volume across all 5 clinic departments (2,410).</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={deptChartConfig} className="h-80 w-full">
                <BarChart data={departmentPerformance}>
                  <CartesianGrid vertical={false} />
                  <XAxis dataKey="department" tickLine={false} axisLine={false} tickMargin={8} />
                  <YAxis tickLine={false} axisLine={false} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="visits" fill="var(--color-visits)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sources">
          <Card>
            <CardHeader>
              <CardTitle>Booking Channel Breakdown</CardTitle>
              <CardDescription>Appointment volume by booking channel.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {appointmentSources.map((item) => (
                <div key={item.source} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{item.source}</span>
                    <span className="text-muted-foreground tabular-nums">
                      {item.count} appointments ({item.share}%)
                    </span>
                  </div>
                  <Progress value={item.share} className="h-2" />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
