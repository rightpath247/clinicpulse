"use client";

import * as React from "react";

import {
  CheckCircle2,
  Clock3,
  Stethoscope,
  UserPlus,
  UserRound,
  UserX,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { PatientRecord } from "@/data/patients";

export type QueueStatus = "Waiting" | "With doctor" | "Completed" | "No-show";

interface QueueEntry {
  id: string;
  patientId: string;
  patientName: string;
  checkInTime: string;
  appointmentTime: string;
  provider: string;
  department: string;
  room: string;
  waitMinutes: number;
  status: QueueStatus;
}

interface WaitlistEntry {
  id: string;
  patientId: string;
  patientName: string;
  reason: string;
  preferredProvider: string;
  requestedAt: string;
  priority: "Standard" | "Priority";
}

function statusBadgeVariant(status: QueueStatus): "default" | "secondary" | "destructive" | "outline" {
  switch (status) {
    case "Waiting":
      return "outline";
    case "With doctor":
      return "default";
    case "Completed":
      return "secondary";
    case "No-show":
      return "destructive";
  }
}

export function DailyQueue({ patients }: { readonly patients: readonly PatientRecord[] }) {
  const nameOf = (id: string) => patients.find((p) => p.id === id)?.name ?? id;

  const [queue, setQueue] = React.useState<QueueEntry[]>([
    {
      id: "Q-101",
      patientId: "MRN-48208",
      patientName: nameOf("MRN-48208"),
      checkInTime: "09:42 AM",
      appointmentTime: "10:00 AM",
      provider: "Dr. Elena Alvarez",
      department: "Internal Medicine",
      room: "Triage 2",
      waitMinutes: 18,
      status: "Waiting",
    },
    {
      id: "Q-102",
      patientId: "MRN-48207",
      patientName: nameOf("MRN-48207"),
      checkInTime: "09:50 AM",
      appointmentTime: "10:15 AM",
      provider: "Dr. David Nguyen",
      department: "Orthopedics",
      room: "Lobby",
      waitMinutes: 10,
      status: "Waiting",
    },
    {
      id: "Q-103",
      patientId: "MRN-48210",
      patientName: nameOf("MRN-48210"),
      checkInTime: "08:52 AM",
      appointmentTime: "09:00 AM",
      provider: "Dr. Maya Patel",
      department: "Primary Care",
      room: "Room 4",
      waitMinutes: 6,
      status: "With doctor",
    },
    {
      id: "Q-104",
      patientId: "MRN-48209",
      patientName: nameOf("MRN-48209"),
      checkInTime: "09:18 AM",
      appointmentTime: "09:30 AM",
      provider: "Dr. Julian Brooks",
      department: "Cardiology",
      room: "Suite 302",
      waitMinutes: 12,
      status: "With doctor",
    },
    {
      id: "Q-105",
      patientId: "MRN-48200",
      patientName: nameOf("MRN-48200"),
      checkInTime: "08:25 AM",
      appointmentTime: "08:30 AM",
      provider: "Dr. Priya Raman",
      department: "Pediatrics",
      room: "Suite 108",
      waitMinutes: 5,
      status: "Completed",
    },
    {
      id: "Q-106",
      patientId: "MRN-48206",
      patientName: nameOf("MRN-48206"),
      checkInTime: "08:05 AM",
      appointmentTime: "08:15 AM",
      provider: "Dr. Maya Patel",
      department: "Primary Care",
      room: "Room 2",
      waitMinutes: 9,
      status: "Completed",
    },
    {
      id: "Q-107",
      patientId: "MRN-48201",
      patientName: nameOf("MRN-48201"),
      checkInTime: "—",
      appointmentTime: "08:45 AM",
      provider: "Dr. David Nguyen",
      department: "Orthopedics",
      room: "—",
      waitMinutes: 0,
      status: "No-show",
    },
    {
      id: "Q-108",
      patientId: "MRN-48193",
      patientName: nameOf("MRN-48193"),
      checkInTime: "09:35 AM",
      appointmentTime: "10:00 AM",
      provider: "Dr. Elena Alvarez",
      department: "Internal Medicine",
      room: "Lobby",
      waitMinutes: 25,
      status: "Waiting",
    },
  ]);

  const [waitlist, setWaitlist] = React.useState<WaitlistEntry[]>([
    {
      id: "WL-01",
      patientId: "MRN-48199",
      patientName: nameOf("MRN-48199"),
      reason: "Earlier ECG follow-up slot",
      preferredProvider: "Dr. Julian Brooks",
      requestedAt: "08:10 AM",
      priority: "Priority",
    },
    {
      id: "WL-02",
      patientId: "MRN-48192",
      patientName: nameOf("MRN-48192"),
      reason: "Inhaler refill & cough check",
      preferredProvider: "Dr. Priya Raman",
      requestedAt: "09:05 AM",
      priority: "Standard",
    },
    {
      id: "WL-03",
      patientId: "MRN-48188",
      patientName: nameOf("MRN-48188"),
      reason: "Walk-in wellness exam",
      preferredProvider: "Dr. Maya Patel",
      requestedAt: "09:28 AM",
      priority: "Standard",
    },
  ]);

  const [filterStatus, setFilterStatus] = React.useState<"all" | QueueStatus>("all");

  const waitingEntries = queue.filter((e) => e.status === "Waiting");
  const withDoctorCount = queue.filter((e) => e.status === "With doctor").length;
  const completedCount = queue.filter((e) => e.status === "Completed").length;
  const noShowCount = queue.filter((e) => e.status === "No-show").length;
  const avgWaitMinutes = waitingEntries.length
    ? Math.round(waitingEntries.reduce((sum, e) => sum + e.waitMinutes, 0) / waitingEntries.length)
    : 0;

  const filteredQueue = filterStatus === "all" ? queue : queue.filter((e) => e.status === filterStatus);

  function updateStatus(id: string, status: QueueStatus) {
    setQueue((prev) => prev.map((entry) => (entry.id === id ? { ...entry, status } : entry)));
  }

  function moveWaitlistToQueue(item: WaitlistEntry) {
    setWaitlist((prev) => prev.filter((w) => w.id !== item.id));
    setQueue((prev) => [
      {
        id: `Q-${Date.now().toString().slice(-3)}`,
        patientId: item.patientId,
        patientName: item.patientName,
        checkInTime: "Just now",
        appointmentTime: "Walk-in",
        provider: item.preferredProvider,
        department: "Clinic",
        room: "Lobby",
        waitMinutes: 1,
        status: "Waiting",
      },
      ...prev,
    ]);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <section className="lg:col-span-9">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h1 className="text-foreground text-3xl leading-none tracking-tight">Daily Queue</h1>
            <p className="text-muted-foreground text-sm">
              Front-desk check-in tracker with live waiting times, visit statuses, and clinic waitlist.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <Card className="shadow-xs">
              <CardHeader>
                <CardTitle className="text-muted-foreground flex items-center gap-2 text-sm font-normal">
                  <div className="bg-muted grid size-7 place-items-center rounded-lg border">
                    <Clock3 className="size-4" />
                  </div>
                  Waiting
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-1">
                <div className="text-2xl leading-none tracking-tight tabular-nums">{waitingEntries.length}</div>
                <p className="text-muted-foreground text-xs tabular-nums">Avg wait: {avgWaitMinutes} min</p>
              </CardContent>
            </Card>

            <Card className="shadow-xs">
              <CardHeader>
                <CardTitle className="text-muted-foreground flex items-center gap-2 text-sm font-normal">
                  <div className="bg-muted grid size-7 place-items-center rounded-lg border">
                    <Stethoscope className="size-4" />
                  </div>
                  With doctor
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-1">
                <div className="text-2xl leading-none tracking-tight tabular-nums">{withDoctorCount}</div>
                <p className="text-muted-foreground text-xs">Currently in exam rooms</p>
              </CardContent>
            </Card>

            <Card className="shadow-xs">
              <CardHeader>
                <CardTitle className="text-muted-foreground flex items-center gap-2 text-sm font-normal">
                  <div className="bg-muted grid size-7 place-items-center rounded-lg border">
                    <CheckCircle2 className="size-4" />
                  </div>
                  Completed
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-1">
                <div className="text-2xl leading-none tracking-tight tabular-nums">{completedCount}</div>
                <p className="text-muted-foreground text-xs">Checked out today</p>
              </CardContent>
            </Card>

            <Card className="shadow-xs">
              <CardHeader>
                <CardTitle className="text-muted-foreground flex items-center gap-2 text-sm font-normal">
                  <div className="bg-muted grid size-7 place-items-center rounded-lg border">
                    <UserX className="size-4" />
                  </div>
                  No-show
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-1">
                <div className="text-2xl leading-none tracking-tight tabular-nums">{noShowCount}</div>
                <p className="text-muted-foreground text-xs">Flagged for follow-up</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle>Check-in List</CardTitle>
                <CardDescription>Update patient status directly as they move through the clinic.</CardDescription>
              </div>
              <Tabs value={filterStatus} onValueChange={(v) => setFilterStatus(v as "all" | QueueStatus)}>
                <TabsList>
                  <TabsTrigger value="all">All</TabsTrigger>
                  <TabsTrigger value="Waiting">Waiting</TabsTrigger>
                  <TabsTrigger value="With doctor">With doctor</TabsTrigger>
                  <TabsTrigger value="Completed">Completed</TabsTrigger>
                  <TabsTrigger value="No-show">No-show</TabsTrigger>
                </TabsList>
              </Tabs>
            </CardHeader>
            <CardContent className="px-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader className="border-t">
                    <TableRow>
                      <TableHead className="px-4">Patient</TableHead>
                      <TableHead className="px-4">Appt / Check-in</TableHead>
                      <TableHead className="px-4">Provider</TableHead>
                      <TableHead className="px-4">Room</TableHead>
                      <TableHead className="px-4">Wait Time</TableHead>
                      <TableHead className="px-4">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredQueue.length > 0 ? (
                      filteredQueue.map((entry) => (
                        <TableRow key={entry.id}>
                          <TableCell className="px-4 py-3">
                            <div className="flex items-center gap-2.5">
                              <span className="bg-muted flex size-8 shrink-0 items-center justify-center rounded-md border">
                                <UserRound className="text-muted-foreground size-4" />
                              </span>
                              <div className="grid min-w-0">
                                <span className="truncate text-sm font-medium">{entry.patientName}</span>
                                <span className="text-muted-foreground text-xs">{entry.patientId}</span>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell className="px-4 py-3 text-sm tabular-nums whitespace-nowrap">
                            <div>{entry.appointmentTime}</div>
                            <div className="text-muted-foreground text-xs">In: {entry.checkInTime}</div>
                          </TableCell>
                          <TableCell className="px-4 py-3 text-sm whitespace-nowrap">{entry.provider}</TableCell>
                          <TableCell className="px-4 py-3 text-sm whitespace-nowrap">{entry.room}</TableCell>
                          <TableCell className="px-4 py-3 text-sm tabular-nums whitespace-nowrap">
                            {entry.status === "No-show" ? (
                              <span className="text-muted-foreground">—</span>
                            ) : (
                              <span className={entry.status === "Waiting" && entry.waitMinutes >= 15 ? "text-destructive font-medium" : undefined}>
                                {entry.waitMinutes} min
                              </span>
                            )}
                          </TableCell>
                          <TableCell className="px-4 py-3">
                            <Select value={entry.status} onValueChange={(v) => updateStatus(entry.id, v as QueueStatus)}>
                              <SelectTrigger className="h-8 w-36" aria-label={`Status for ${entry.patientName}`}>
                                <Badge variant={statusBadgeVariant(entry.status)} className="border-0 px-1.5 py-0">
                                  <SelectValue />
                                </Badge>
                              </SelectTrigger>
                              <SelectContent>
                                <SelectGroup>
                                  <SelectItem value="Waiting">Waiting</SelectItem>
                                  <SelectItem value="With doctor">With doctor</SelectItem>
                                  <SelectItem value="Completed">Completed</SelectItem>
                                  <SelectItem value="No-show">No-show</SelectItem>
                                </SelectGroup>
                              </SelectContent>
                            </Select>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={6} className="text-muted-foreground h-24 text-center">
                          No patients in this status.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="flex flex-col gap-6 lg:col-span-3">
        <Card>
          <CardHeader>
            <CardTitle>Waitlist</CardTitle>
            <CardDescription>{waitlist.length} patients waiting for an open slot</CardDescription>
            <CardAction>
              <Badge variant="outline">{waitlist.length}</Badge>
            </CardAction>
          </CardHeader>
          <CardContent className="space-y-3">
            {waitlist.length > 0 ? (
              waitlist.map((item) => (
                <div key={item.id} className="space-y-2 rounded-lg border p-3 text-sm">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="truncate font-medium">{item.patientName}</div>
                      <div className="text-muted-foreground text-xs">{item.patientId}</div>
                    </div>
                    <Badge variant={item.priority === "Priority" ? "destructive" : "secondary"} className="shrink-0 text-[10px]">
                      {item.priority}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground text-xs">{item.reason}</p>
                  <div className="text-muted-foreground flex items-center justify-between text-xs">
                    <span>{item.preferredProvider}</span>
                    <span className="tabular-nums">{item.requestedAt}</span>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                    onClick={() => moveWaitlistToQueue(item)}
                  >
                    <UserPlus data-icon="inline-start" />
                    Check in now
                  </Button>
                </div>
              ))
            ) : (
              <p className="text-muted-foreground text-sm">Waitlist is empty.</p>
            )}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
