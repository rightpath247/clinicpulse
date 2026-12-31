"use client";

import * as React from "react";

import { AlertTriangle, Calendar, CalendarCheck, CalendarClock, CheckCircle2, Loader2, RefreshCw } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  type AppointmentRow,
  type AppointmentStatus,
  computeAppointmentSummary,
  fetchAppointments,
  formatPktDate,
  formatPktTime,
} from "@/lib/appointments";

function statusBadgeVariant(status: AppointmentStatus): "default" | "secondary" | "destructive" | "outline" {
  switch (status) {
    case "Confirmed":
    case "Completed":
      return "secondary";
    case "Canceled":
    case "No-show":
      return "destructive";
    case "Scheduled":
      return "outline";
  }
}

export function AppointmentsOverview() {
  const [appointments, setAppointments] = React.useState<AppointmentRow[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const load = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const rows = await fetchAppointments();
      setAppointments(rows);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load appointments from Supabase.");
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    void load();
  }, [load]);

  const summary = React.useMemo(() => computeAppointmentSummary(appointments), [appointments]);

  return (
    <div className="flex flex-col gap-4 md:gap-6">
      {error && (
        <Alert variant="destructive">
          <AlertTriangle />
          <AlertTitle>Unable to load appointments</AlertTitle>
          <AlertDescription className="flex flex-wrap items-center justify-between gap-2">
            <span>{error}</span>
            <Button variant="outline" size="sm" onClick={() => void load()}>
              <RefreshCw data-icon="inline-start" />
              Retry
            </Button>
          </AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardHeader>
            <CardDescription className="flex items-center gap-1.5">
              <Calendar className="size-4" />
              Total Appointments
            </CardDescription>
            <CardTitle className="text-3xl tabular-nums">{loading ? "—" : summary.total}</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground text-xs">Loaded from Supabase</CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardDescription className="flex items-center gap-1.5">
              <CalendarCheck className="size-4" />
              Today (PKT)
            </CardDescription>
            <CardTitle className="text-3xl tabular-nums">{loading ? "—" : summary.today}</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground text-xs">Scheduled for today in Pakistan time</CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardDescription className="flex items-center gap-1.5">
              <CalendarClock className="size-4" />
              Upcoming
            </CardDescription>
            <CardTitle className="text-3xl tabular-nums">{loading ? "—" : summary.upcoming}</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground text-xs">Future active appointments</CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardDescription className="flex items-center gap-1.5">
              <CheckCircle2 className="size-4" />
              Completed
            </CardDescription>
            <CardTitle className="text-3xl tabular-nums">{loading ? "—" : summary.completed}</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground text-xs">Visits marked completed</CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="leading-none">Upcoming &amp; Recent Appointments</CardTitle>
          <CardDescription>Live records from the Supabase appointments table (Pakistan Time, PKT).</CardDescription>
          <CardAction>
            <Button variant="outline" size="sm" onClick={() => void load()} disabled={loading}>
              <RefreshCw className={loading ? "animate-spin" : undefined} data-icon="inline-start" />
              Refresh
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent className="px-0">
          {loading ? (
            <div className="text-muted-foreground flex h-32 items-center justify-center gap-2 text-sm">
              <Loader2 className="size-4 animate-spin" />
              Loading appointments...
            </div>
          ) : appointments.length === 0 ? (
            <div className="text-muted-foreground flex h-32 items-center justify-center text-sm">
              No appointments found in Supabase yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="border-t">
                  <TableRow>
                    <TableHead className="px-4">Patient</TableHead>
                    <TableHead className="px-4">Provider</TableHead>
                    <TableHead className="px-4">Department</TableHead>
                    <TableHead className="px-4">Visit Type</TableHead>
                    <TableHead className="px-4">Date &amp; Time (PKT)</TableHead>
                    <TableHead className="px-4">Duration</TableHead>
                    <TableHead className="px-4">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {appointments.map((appt) => (
                    <TableRow key={appt.id}>
                      <TableCell className="px-4">
                        <div className="font-medium">{appt.patient_name}</div>
                        <div className="text-muted-foreground text-xs">{appt.mrn}</div>
                      </TableCell>
                      <TableCell className="px-4 text-sm whitespace-nowrap">{appt.provider}</TableCell>
                      <TableCell className="px-4 text-sm whitespace-nowrap">{appt.department}</TableCell>
                      <TableCell className="px-4">
                        <Badge variant="outline">{appt.visit_type}</Badge>
                      </TableCell>
                      <TableCell className="px-4 text-sm whitespace-nowrap tabular-nums">
                        <div>{formatPktDate(appt.appointment_at)}</div>
                        <div className="text-muted-foreground text-xs">{formatPktTime(appt.appointment_at)}</div>
                      </TableCell>
                      <TableCell className="px-4 text-sm tabular-nums whitespace-nowrap">
                        {appt.duration_minutes} min
                      </TableCell>
                      <TableCell className="px-4">
                        <Badge variant={statusBadgeVariant(appt.status)}>{appt.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
