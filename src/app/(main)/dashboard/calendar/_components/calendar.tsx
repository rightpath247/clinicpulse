"use client";

import * as React from "react";

import { useCalendarController } from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/react/daygrid";
import interactionPlugin from "@fullcalendar/react/interaction";
import listPlugin from "@fullcalendar/react/list";
import multiMonthPlugin from "@fullcalendar/react/multimonth";
import timeGridPlugin from "@fullcalendar/react/timegrid";
import { differenceInCalendarDays, endOfMonth, format, startOfMonth } from "date-fns";
import {
  AlertTriangle,
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Clock,
  Loader2,
  Plus,
  RefreshCw,
  Stethoscope,
  XIcon,
} from "lucide-react";

import { EventCalendarViews } from "@/components/calendar/event-calendar-views";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { patients } from "@/data/patients";
import {
  ALLOWED_APPOINTMENT_STATUSES,
  ALLOWED_VISIT_TYPES,
  type AppointmentRow,
  type AppointmentStatus,
  fetchAppointments,
  formatPktDateTime,
  formatPktTime,
  getPktDateKey,
  insertAppointment,
  pktInputsToIso,
  type VisitType,
} from "@/lib/appointments";

import { hasScheduleConflict, providers } from "./events-data";

const views = [
  { key: "dayGridMonth", label: "Month" },
  { key: "timeGridWeek", label: "Week" },
  { key: "timeGridDay", label: "Day" },
];

const plugins = [dayGridPlugin, timeGridPlugin, listPlugin, interactionPlugin, multiMonthPlugin];

function getTodayPktInputValue() {
  return getPktDateKey(new Date());
}

export function Calendar() {
  const controller = useCalendarController();
  const [appointments, setAppointments] = React.useState<AppointmentRow[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const [selectedProvider, setSelectedProvider] = React.useState<string>("all");
  const [eventCount, setEventCount] = React.useState(0);
  const [dateInfo, setDateInfo] = React.useState(() => {
    const now = new Date();
    return {
      title: format(now, "MMMM yyyy"),
      days: differenceInCalendarDays(endOfMonth(now), startOfMonth(now)) + 1,
    };
  });

  // Booking dialog state (Insert only)
  const [bookOpen, setBookOpen] = React.useState(false);
  const [bookPatientId, setBookPatientId] = React.useState(patients[0]?.id ?? "");
  const [bookProviderId, setBookProviderId] = React.useState(providers[0]?.id ?? "");
  const [bookVisitType, setBookVisitType] = React.useState<VisitType>("Follow-up");
  const [bookStatus, setBookStatus] = React.useState<AppointmentStatus>("Scheduled");
  const [bookDate, setBookDate] = React.useState(() => getTodayPktInputValue());
  const [bookTime, setBookTime] = React.useState("10:00");
  const [bookDuration, setBookDuration] = React.useState("30");
  const [isSaving, setIsSaving] = React.useState(false);
  const [saveError, setSaveError] = React.useState<string | null>(null);

  // Read-only detail dialog state (no reschedule/cancel since anon can only SELECT & INSERT)
  const [activeAppointment, setActiveAppointment] = React.useState<AppointmentRow | null>(null);

  const loadAppointments = React.useCallback(async () => {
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
    void loadAppointments();
  }, [loadAppointments]);

  const visibleAppointments = React.useMemo(
    () =>
      appointments.filter((appt) => {
        if (selectedProvider === "all") return true;
        const provider = providers.find((p) => p.id === selectedProvider);
        return provider ? appt.provider === provider.name : true;
      }),
    [appointments, selectedProvider],
  );

  const calendarEvents = React.useMemo(
    () =>
      visibleAppointments.map((appt) => {
        const start = new Date(appt.appointment_at);
        const end = new Date(start.getTime() + appt.duration_minutes * 60_000);
        return {
          id: appt.id,
          title: `${appt.patient_name} · ${appt.visit_type} (${formatPktTime(start)})`,
          start,
          end,
        };
      }),
    [visibleAppointments],
  );

  const selectedBookProvider = providers.find((p) => p.id === bookProviderId) ?? providers[0];
  const bookStartIso = bookDate && bookTime ? pktInputsToIso(bookDate, bookTime) : "";
  const bookStartDate = bookStartIso ? new Date(bookStartIso) : null;
  const bookEndDate = bookStartDate ? new Date(bookStartDate.getTime() + (Number(bookDuration) || 30) * 60_000) : null;
  const bookConflict =
    bookOpen && bookStartDate && bookEndDate && selectedBookProvider
      ? hasScheduleConflict(appointments, {
          providerName: selectedBookProvider.name,
          start: bookStartDate,
          end: bookEndDate,
        })
      : undefined;

  function openBookDialog() {
    setBookDate(getTodayPktInputValue());
    setBookTime("10:00");
    setBookStatus("Scheduled");
    setSaveError(null);
    setBookOpen(true);
  }

  async function handleBookSubmit(event: React.FormEvent) {
    event.preventDefault();
    const patient = patients.find((p) => p.id === bookPatientId);
    const provider = providers.find((p) => p.id === bookProviderId);
    if (!patient || !provider || !bookDate || !bookTime) return;

    setIsSaving(true);
    setSaveError(null);
    try {
      const created = await insertAppointment({
        patient_name: patient.name,
        mrn: patient.id,
        provider: provider.name,
        department: provider.department,
        visit_type: bookVisitType,
        appointment_at: pktInputsToIso(bookDate, bookTime),
        duration_minutes: Number(bookDuration) || 30,
        status: bookStatus,
      });
      setAppointments((prev) =>
        [...prev, created].sort(
          (a, b) => new Date(a.appointment_at).getTime() - new Date(b.appointment_at).getTime(),
        ),
      );
      setBookOpen(false);
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : "Failed to save appointment.");
    } finally {
      setIsSaving(false);
    }
  }

  const todayPktKey = getTodayPktInputValue();

  return (
    <div className="flex flex-col gap-4">
      {error && (
        <Alert variant="destructive">
          <AlertTriangle />
          <AlertTitle>Unable to load appointments</AlertTitle>
          <AlertDescription className="flex flex-wrap items-center justify-between gap-2">
            <span>{error}</span>
            <Button variant="outline" size="sm" onClick={() => void loadAppointments()}>
              <RefreshCw data-icon="inline-start" />
              Retry
            </Button>
          </AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
        {providers.map((provider) => {
          const todayBooked = appointments.filter(
            (a) =>
              a.provider === provider.name &&
              a.status !== "Canceled" &&
              getPktDateKey(a.appointment_at) === todayPktKey,
          ).length;
          const isBusy = todayBooked >= 3;

          return (
            <button
              key={provider.id}
              type="button"
              onClick={() => setSelectedProvider((curr) => (curr === provider.id ? "all" : provider.id))}
              className={`bg-card flex flex-col gap-1.5 rounded-lg border p-3 text-left transition-colors ${
                selectedProvider === provider.id ? "border-primary ring-primary/20 ring-2" : "hover:bg-muted/50"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-sm font-medium">{provider.name}</span>
                <Badge variant={isBusy ? "destructive" : "secondary"} className="shrink-0 text-[10px]">
                  {isBusy ? "Limited" : "Available"}
                </Badge>
              </div>
              <div className="text-muted-foreground text-xs">{provider.department}</div>
              <div className="text-muted-foreground flex items-center justify-between gap-2 pt-0.5 text-xs tabular-nums">
                <span className="flex items-center gap-1">
                  <Clock className="size-3" />
                  {provider.hours} PKT
                </span>
                <span>{todayBooked} today</span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col overflow-hidden rounded-md border">
        <div className="bg-sidebar text-sidebar-foreground flex flex-col gap-4 border-b p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex min-w-0 shrink-0 flex-col gap-1">
            <div className="flex items-center gap-2 text-lg leading-none font-medium">
              <span>{dateInfo.title}</span>
              {loading && <Loader2 className="text-muted-foreground size-4 animate-spin" />}
            </div>
            <p className="text-muted-foreground text-sm">
              {dateInfo.days} days · {eventCount} appointments (Pakistan Time, PKT)
              {selectedProvider !== "all" && ` · ${providers.find((p) => p.id === selectedProvider)?.name}`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Select value={selectedProvider} onValueChange={setSelectedProvider}>
              <SelectTrigger className="w-full sm:w-48" aria-label="Filter by provider">
                <Stethoscope />
                <SelectValue />
              </SelectTrigger>
              <SelectContent position="popper">
                <SelectGroup>
                  <SelectItem value="all">All providers</SelectItem>
                  {providers.map((provider) => (
                    <SelectItem key={provider.id} value={provider.id}>
                      {provider.name}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
            <ButtonGroup>
              <Button size="icon" variant="outline" onClick={() => controller.prev()} aria-label="Previous period">
                <ChevronLeft />
              </Button>
              <Button variant="outline" onClick={() => controller.today()}>
                Today
              </Button>
              <Button size="icon" variant="outline" onClick={() => controller.next()} aria-label="Next period">
                <ChevronRight />
              </Button>
            </ButtonGroup>
            <Select
              value={controller.view?.type ?? views[0].key}
              onValueChange={(value) => {
                controller.changeView(value);
              }}
            >
              <SelectTrigger className="w-28" aria-label="Calendar view">
                <CalendarIcon />
                <SelectValue />
              </SelectTrigger>
              <SelectContent align="end">
                <SelectGroup>
                  {views.map((v) => (
                    <SelectItem key={v.key} value={v.key}>
                      {v.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
            <Button variant="outline" size="icon" onClick={() => void loadAppointments()} aria-label="Refresh appointments">
              <RefreshCw className={loading ? "animate-spin" : undefined} />
            </Button>
            <Button onClick={openBookDialog}>
              <Plus />
              Book appointment
            </Button>
          </div>
        </div>

        <EventCalendarViews
          controller={controller}
          initialView={views[0].key}
          plugins={[...plugins]}
          timeZone="Asia/Karachi"
          popoverCloseContent={() => <XIcon className="text-muted-foreground group-hover:text-foreground size-5" />}
          events={calendarEvents}
          nowIndicator
          eventClick={(info) => {
            const found = appointments.find((a) => a.id === info.event.id);
            if (found) {
              setActiveAppointment(found);
            }
          }}
          datesSet={(info) => {
            setDateInfo({
              title: info.view.title,
              days: differenceInCalendarDays(info.view.currentEnd, info.view.currentStart),
            });
            setEventCount(
              visibleAppointments.filter((appt) => {
                const start = new Date(appt.appointment_at);
                return start >= info.start && start < info.end;
              }).length,
            );
          }}
        />
      </div>

      {/* Book Appointment Dialog (INSERT into Supabase) */}
      <Dialog open={bookOpen} onOpenChange={setBookOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Book Appointment</DialogTitle>
            <DialogDescription>
              Saves directly to the appointments database. Times are interpreted in Pakistan Time (PKT, UTC+05:00).
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleBookSubmit} className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="book-patient">Patient</Label>
              <Select value={bookPatientId} onValueChange={setBookPatientId}>
                <SelectTrigger id="book-patient" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {patients.map((p) => (
                      <SelectItem key={p.id} value={p.id}>
                        {p.name} ({p.id})
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="book-provider">Provider</Label>
                <Select value={bookProviderId} onValueChange={setBookProviderId}>
                  <SelectTrigger id="book-provider" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {providers.map((p) => (
                        <SelectItem key={p.id} value={p.id}>
                          {p.name} ({p.department})
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="book-type">Visit Type</Label>
                <Select value={bookVisitType} onValueChange={(v) => setBookVisitType(v as VisitType)}>
                  <SelectTrigger id="book-type" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {ALLOWED_VISIT_TYPES.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="book-status">Status</Label>
                <Select value={bookStatus} onValueChange={(v) => setBookStatus(v as AppointmentStatus)}>
                  <SelectTrigger id="book-status" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {ALLOWED_APPOINTMENT_STATUSES.map((status) => (
                        <SelectItem key={status} value={status}>
                          {status}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="book-duration">Duration</Label>
                <Select value={bookDuration} onValueChange={setBookDuration}>
                  <SelectTrigger id="book-duration" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="15">15 min</SelectItem>
                      <SelectItem value="20">20 min</SelectItem>
                      <SelectItem value="30">30 min</SelectItem>
                      <SelectItem value="45">45 min</SelectItem>
                      <SelectItem value="60">60 min</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="book-date">Date (PKT)</Label>
                <Input id="book-date" type="date" value={bookDate} onChange={(e) => setBookDate(e.target.value)} required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="book-time">Time (PKT)</Label>
                <Input id="book-time" type="time" value={bookTime} onChange={(e) => setBookTime(e.target.value)} required />
              </div>
            </div>

            {bookConflict && (
              <Alert variant="destructive">
                <AlertTriangle />
                <AlertTitle>Scheduling Conflict</AlertTitle>
                <AlertDescription>
                  {bookConflict.provider} already has {bookConflict.patient_name} booked at{" "}
                  {formatPktTime(bookConflict.appointment_at)}.
                </AlertDescription>
              </Alert>
            )}

            {saveError && (
              <Alert variant="destructive">
                <AlertTriangle />
                <AlertTitle>Could not save appointment</AlertTitle>
                <AlertDescription>{saveError}</AlertDescription>
              </Alert>
            )}

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setBookOpen(false)} disabled={isSaving}>
                Close
              </Button>
              <Button type="submit" disabled={isSaving}>
                {isSaving && <Loader2 className="animate-spin" data-icon="inline-start" />}
                {isSaving ? "Saving..." : "Confirm booking"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Read-only Appointment Details Dialog */}
      <Dialog open={Boolean(activeAppointment)} onOpenChange={(open) => !open && setActiveAppointment(null)}>
        <DialogContent className="sm:max-w-md">
          {activeAppointment && (
            <>
              <DialogHeader>
                <DialogTitle>{activeAppointment.patient_name}</DialogTitle>
                <DialogDescription>
                  {activeAppointment.mrn} · {activeAppointment.department}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-3 text-sm">
                <div className="bg-muted/40 flex items-center justify-between rounded-md border p-3">
                  <span className="text-muted-foreground">Date &amp; Time</span>
                  <span className="font-medium tabular-nums">{formatPktDateTime(activeAppointment.appointment_at)}</span>
                </div>
                <div className="flex items-center justify-between px-1">
                  <span className="text-muted-foreground">Provider</span>
                  <span className="font-medium">{activeAppointment.provider}</span>
                </div>
                <div className="flex items-center justify-between px-1">
                  <span className="text-muted-foreground">Visit Type</span>
                  <Badge variant="outline">{activeAppointment.visit_type}</Badge>
                </div>
                <div className="flex items-center justify-between px-1">
                  <span className="text-muted-foreground">Duration</span>
                  <span className="tabular-nums">{activeAppointment.duration_minutes} min</span>
                </div>
                <div className="flex items-center justify-between px-1">
                  <span className="text-muted-foreground">Status</span>
                  <Badge variant={activeAppointment.status === "Canceled" ? "destructive" : "secondary"}>
                    {activeAppointment.status}
                  </Badge>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setActiveAppointment(null)}>
                  Close
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
