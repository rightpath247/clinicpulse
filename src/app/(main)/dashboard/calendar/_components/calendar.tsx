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
  Plus,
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
  type ClinicAppointment,
  hasScheduleConflict,
  initialAppointments,
  providers,
} from "./events-data";

const views = [
  { key: "dayGridMonth", label: "Month" },
  { key: "timeGridWeek", label: "Week" },
  { key: "timeGridDay", label: "Day" },
];

const visitTypes: ClinicAppointment["visitType"][] = [
  "Office Visit",
  "Follow-up",
  "Annual Physical",
  "Telehealth",
  "Lab Review",
  "Urgent Care",
];

const plugins = [dayGridPlugin, timeGridPlugin, listPlugin, interactionPlugin, multiMonthPlugin];

function toDateInputValue(date: Date) {
  return format(date, "yyyy-MM-dd");
}

function toTimeInputValue(date: Date) {
  return format(date, "HH:mm");
}

function combineDateAndTime(dateStr: string, timeStr: string) {
  const [year, month, day] = dateStr.split("-").map(Number);
  const [hours, minutes] = timeStr.split(":").map(Number);
  return new Date(year, (month || 1) - 1, day || 1, hours || 9, minutes || 0, 0, 0);
}

export function Calendar() {
  const controller = useCalendarController();
  const [appointments, setAppointments] = React.useState<ClinicAppointment[]>(initialAppointments);
  const [selectedProvider, setSelectedProvider] = React.useState<string>("all");
  const [eventCount, setEventCount] = React.useState(0);
  const [dateInfo, setDateInfo] = React.useState(() => {
    const now = new Date();
    return {
      title: format(now, "MMMM yyyy"),
      days: differenceInCalendarDays(endOfMonth(now), startOfMonth(now)) + 1,
    };
  });

  // Booking dialog state
  const [bookOpen, setBookOpen] = React.useState(false);
  const [bookPatientId, setBookPatientId] = React.useState(patients[0]?.id ?? "");
  const [bookProviderId, setBookProviderId] = React.useState(providers[0]?.id ?? "");
  const [bookVisitType, setBookVisitType] = React.useState<ClinicAppointment["visitType"]>("Follow-up");
  const [bookDate, setBookDate] = React.useState(() => toDateInputValue(new Date()));
  const [bookTime, setBookTime] = React.useState("09:00");
  const [bookDuration, setBookDuration] = React.useState("30");

  // Details / reschedule dialog state
  const [activeAppointment, setActiveAppointment] = React.useState<ClinicAppointment | null>(null);
  const [rescheduleDate, setRescheduleDate] = React.useState("");
  const [rescheduleTime, setRescheduleTime] = React.useState("");

  const visibleAppointments = React.useMemo(
    () =>
      appointments.filter((appt) => {
        if (appt.status === "Canceled") return false;
        if (selectedProvider !== "all" && appt.providerId !== selectedProvider) return false;
        return true;
      }),
    [appointments, selectedProvider],
  );

  const calendarEvents = React.useMemo(
    () =>
      visibleAppointments.map((appt) => ({
        id: appt.id,
        title: `${appt.patientName} · ${appt.visitType} (${appt.providerName.replace("Dr. ", "")})`,
        start: appt.start,
        end: appt.end,
      })),
    [visibleAppointments],
  );

  const bookStart = combineDateAndTime(bookDate, bookTime);
  const bookEnd = new Date(bookStart.getTime() + (Number(bookDuration) || 30) * 60_000);
  const bookConflict = bookOpen
    ? hasScheduleConflict(appointments, {
        providerId: bookProviderId,
        start: bookStart,
        end: bookEnd,
      })
    : undefined;

  const rescheduleStart = activeAppointment && rescheduleDate && rescheduleTime
    ? combineDateAndTime(rescheduleDate, rescheduleTime)
    : null;
  const rescheduleDurationMs = activeAppointment
    ? activeAppointment.end.getTime() - activeAppointment.start.getTime()
    : 30 * 60_000;
  const rescheduleEnd = rescheduleStart ? new Date(rescheduleStart.getTime() + rescheduleDurationMs) : null;
  const rescheduleConflict =
    activeAppointment && rescheduleStart && rescheduleEnd
      ? hasScheduleConflict(appointments, {
          providerId: activeAppointment.providerId,
          start: rescheduleStart,
          end: rescheduleEnd,
          excludeId: activeAppointment.id,
        })
      : undefined;

  function openBookDialog() {
    setBookDate(toDateInputValue(new Date()));
    setBookTime("10:00");
    setBookOpen(true);
  }

  function handleBookSubmit(event: React.FormEvent) {
    event.preventDefault();
    const patient = patients.find((p) => p.id === bookPatientId);
    const provider = providers.find((p) => p.id === bookProviderId);
    if (!patient || !provider) return;

    const newAppt: ClinicAppointment = {
      id: `APT-${Date.now().toString().slice(-4)}`,
      patientId: patient.id,
      patientName: patient.name,
      providerId: provider.id,
      providerName: provider.name,
      visitType: bookVisitType,
      start: bookStart,
      end: bookEnd,
      status: "Scheduled",
      room: bookVisitType === "Telehealth" ? "Virtual" : "Room 3",
    };

    setAppointments((prev) => [...prev, newAppt]);
    setBookOpen(false);
  }

  function handleReschedule() {
    if (!activeAppointment || !rescheduleStart || !rescheduleEnd) return;
    setAppointments((prev) =>
      prev.map((appt) =>
        appt.id === activeAppointment.id ? { ...appt, start: rescheduleStart, end: rescheduleEnd } : appt,
      ),
    );
    setActiveAppointment(null);
  }

  function handleCancelAppointment() {
    if (!activeAppointment) return;
    setAppointments((prev) =>
      prev.map((appt) => (appt.id === activeAppointment.id ? { ...appt, status: "Canceled" } : appt)),
    );
    setActiveAppointment(null);
  }

  const todayStr = toDateInputValue(new Date());

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
        {providers.map((provider) => {
          const todayBooked = appointments.filter(
            (a) => a.providerId === provider.id && a.status !== "Canceled" && toDateInputValue(a.start) === todayStr,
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
                  {provider.hours}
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
            <div className="text-lg leading-none font-medium">{dateInfo.title}</div>
            <p className="text-muted-foreground text-sm">
              {dateInfo.days} days · {eventCount} appointments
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
          popoverCloseContent={() => <XIcon className="text-muted-foreground group-hover:text-foreground size-5" />}
          events={calendarEvents}
          nowIndicator
          eventClick={(info) => {
            const found = appointments.find((a) => a.id === info.event.id);
            if (found) {
              setActiveAppointment(found);
              setRescheduleDate(toDateInputValue(found.start));
              setRescheduleTime(toTimeInputValue(found.start));
            }
          }}
          datesSet={(info) => {
            setDateInfo({
              title: info.view.title,
              days: differenceInCalendarDays(info.view.currentEnd, info.view.currentStart),
            });
            setEventCount(
              visibleAppointments.filter((appt) => appt.start >= info.start && appt.start < info.end).length,
            );
          }}
        />
      </div>

      {/* Book Appointment Dialog */}
      <Dialog open={bookOpen} onOpenChange={setBookOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Book Appointment</DialogTitle>
            <DialogDescription>Schedule a clinic visit with automatic provider conflict checking.</DialogDescription>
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
                          {p.name}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="book-type">Visit Type</Label>
                <Select value={bookVisitType} onValueChange={(v) => setBookVisitType(v as ClinicAppointment["visitType"])}>
                  <SelectTrigger id="book-type" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {visitTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="grid gap-2">
                <Label htmlFor="book-date">Date</Label>
                <Input id="book-date" type="date" value={bookDate} onChange={(e) => setBookDate(e.target.value)} required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="book-time">Time</Label>
                <Input id="book-time" type="time" value={bookTime} onChange={(e) => setBookTime(e.target.value)} required />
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
                      <SelectItem value="30">30 min</SelectItem>
                      <SelectItem value="45">45 min</SelectItem>
                      <SelectItem value="60">60 min</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {bookConflict && (
              <Alert variant="destructive">
                <AlertTriangle />
                <AlertTitle>Scheduling Conflict</AlertTitle>
                <AlertDescription>
                  {bookConflict.providerName} already has {bookConflict.patientName} booked{" "}
                  {format(bookConflict.start, "h:mm a")}–{format(bookConflict.end, "h:mm a")}.
                </AlertDescription>
              </Alert>
            )}

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setBookOpen(false)}>
                Close
              </Button>
              <Button type="submit">Confirm booking</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Appointment Details / Reschedule / Cancel Dialog */}
      <Dialog open={Boolean(activeAppointment)} onOpenChange={(open) => !open && setActiveAppointment(null)}>
        <DialogContent className="sm:max-w-md">
          {activeAppointment && (
            <>
              <DialogHeader>
                <DialogTitle>{activeAppointment.patientName}</DialogTitle>
                <DialogDescription>
                  {activeAppointment.patientId} · {activeAppointment.visitType} · {activeAppointment.providerName} (
                  {activeAppointment.room})
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="bg-muted/40 flex items-center justify-between rounded-md border p-3 text-sm">
                  <span>Current slot</span>
                  <span className="font-medium tabular-nums">
                    {format(activeAppointment.start, "MMM d, h:mm a")}–{format(activeAppointment.end, "h:mm a")}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="grid gap-2">
                    <Label htmlFor="reschedule-date">New date</Label>
                    <Input
                      id="reschedule-date"
                      type="date"
                      value={rescheduleDate}
                      onChange={(e) => setRescheduleDate(e.target.value)}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="reschedule-time">New time</Label>
                    <Input
                      id="reschedule-time"
                      type="time"
                      value={rescheduleTime}
                      onChange={(e) => setRescheduleTime(e.target.value)}
                    />
                  </div>
                </div>

                {rescheduleConflict && (
                  <Alert variant="destructive">
                    <AlertTriangle />
                    <AlertTitle>Conflict Warning</AlertTitle>
                    <AlertDescription>
                      Overlaps with {rescheduleConflict.patientName} ({format(rescheduleConflict.start, "h:mm a")}–
                      {format(rescheduleConflict.end, "h:mm a")}).
                    </AlertDescription>
                  </Alert>
                )}
              </div>
              <DialogFooter className="flex-col gap-2 sm:flex-row sm:justify-between">
                <Button variant="destructive" onClick={handleCancelAppointment}>
                  Cancel appointment
                </Button>
                <Button onClick={handleReschedule}>Reschedule</Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
