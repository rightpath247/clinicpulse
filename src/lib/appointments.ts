import { getSupabaseClient } from "@/lib/supabase/client";

export const PKT_TIMEZONE = "Asia/Karachi";

export const ALLOWED_VISIT_TYPES = [
  "Office Visit",
  "Follow-up",
  "Annual Physical",
  "Telehealth",
  "Lab Review",
  "Urgent Care",
] as const;

export const ALLOWED_APPOINTMENT_STATUSES = [
  "Scheduled",
  "Confirmed",
  "Completed",
  "Canceled",
  "No-show",
] as const;

export type VisitType = (typeof ALLOWED_VISIT_TYPES)[number];
export type AppointmentStatus = (typeof ALLOWED_APPOINTMENT_STATUSES)[number];

export interface AppointmentRow {
  id: string;
  patient_name: string;
  mrn: string;
  provider: string;
  department: string;
  visit_type: VisitType;
  appointment_at: string;
  duration_minutes: number;
  status: AppointmentStatus;
  created_at: string;
}

export interface CreateAppointmentInput {
  patient_name: string;
  mrn: string;
  provider: string;
  department: string;
  visit_type: VisitType;
  appointment_at: string;
  duration_minutes: number;
  status: AppointmentStatus;
}

export interface AppointmentSummary {
  total: number;
  today: number;
  upcoming: number;
  completed: number;
}

const pktDateFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: PKT_TIMEZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

const pktDisplayDateFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: PKT_TIMEZONE,
  month: "short",
  day: "numeric",
  year: "numeric",
});

const pktDisplayTimeFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: PKT_TIMEZONE,
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

export function getPktDateKey(date: Date | string): string {
  const parsed = typeof date === "string" ? new Date(date) : date;
  return pktDateFormatter.format(parsed);
}

export function formatPktDate(date: Date | string): string {
  const parsed = typeof date === "string" ? new Date(date) : date;
  return pktDisplayDateFormatter.format(parsed);
}

export function formatPktTime(date: Date | string): string {
  const parsed = typeof date === "string" ? new Date(date) : date;
  return `${pktDisplayTimeFormatter.format(parsed)} PKT`;
}

export function formatPktDateTime(date: Date | string): string {
  return `${formatPktDate(date)} · ${formatPktTime(date)}`;
}

/**
 * Converts a YYYY-MM-DD date and HH:mm time entered in Pakistan time (PKT, UTC+05:00)
 * into an ISO-8601 UTC timestamp suitable for storing in Postgres timestamptz.
 */
export function pktInputsToIso(dateStr: string, timeStr: string): string {
  const isoWithOffset = `${dateStr}T${timeStr}:00+05:00`;
  return new Date(isoWithOffset).toISOString();
}

export function computeAppointmentSummary(appointments: readonly AppointmentRow[]): AppointmentSummary {
  const now = new Date();
  const todayKey = getPktDateKey(now);

  let today = 0;
  let upcoming = 0;
  let completed = 0;

  for (const appt of appointments) {
    if (appt.status === "Completed") {
      completed += 1;
    }

    const apptDate = new Date(appt.appointment_at);
    const apptKey = getPktDateKey(apptDate);

    if (apptKey === todayKey) {
      today += 1;
    }

    if (apptDate.getTime() > now.getTime() && appt.status !== "Canceled" && appt.status !== "Completed") {
      upcoming += 1;
    }
  }

  return {
    total: appointments.length,
    today,
    upcoming,
    completed,
  };
}

export async function fetchAppointments(): Promise<AppointmentRow[]> {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from("appointments")
    .select("id, patient_name, mrn, provider, department, visit_type, appointment_at, duration_minutes, status, created_at")
    .order("appointment_at", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as AppointmentRow[];
}

export async function insertAppointment(input: CreateAppointmentInput): Promise<AppointmentRow> {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from("appointments")
    .insert([input])
    .select("id, patient_name, mrn, provider, department, visit_type, appointment_at, duration_minutes, status, created_at")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data as AppointmentRow;
}
