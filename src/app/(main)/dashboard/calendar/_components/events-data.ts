import { addDays, setHours, setMinutes, startOfToday } from "date-fns";

import { patients } from "@/data/patients";

export type AppointmentStatus = "Scheduled" | "Confirmed" | "Canceled";

export interface ProviderProfile {
  id: string;
  name: string;
  department: string;
  hours: string;
  availableDays: string;
}

export interface ClinicAppointment {
  id: string;
  patientId: string;
  patientName: string;
  providerId: string;
  providerName: string;
  visitType: "Office Visit" | "Follow-up" | "Annual Physical" | "Telehealth" | "Lab Review" | "Urgent Care";
  start: Date;
  end: Date;
  status: AppointmentStatus;
  room: string;
}

export const providers: ProviderProfile[] = [
  {
    id: "patel",
    name: "Dr. Maya Patel",
    department: "Primary Care",
    hours: "08:00 – 16:30",
    availableDays: "Mon–Fri",
  },
  {
    id: "brooks",
    name: "Dr. Julian Brooks",
    department: "Cardiology",
    hours: "08:30 – 17:00",
    availableDays: "Mon–Thu",
  },
  {
    id: "alvarez",
    name: "Dr. Elena Alvarez",
    department: "Internal Medicine",
    hours: "09:00 – 17:00",
    availableDays: "Tue–Fri",
  },
  {
    id: "raman",
    name: "Dr. Priya Raman",
    department: "Pediatrics",
    hours: "08:00 – 15:30",
    availableDays: "Mon–Fri",
  },
  {
    id: "nguyen",
    name: "Dr. David Nguyen",
    department: "Orthopedics",
    hours: "09:00 – 16:00",
    availableDays: "Mon, Wed, Fri",
  },
];

const today = startOfToday();
const slot = (dayOffset: number, hour: number, minute = 0) => setMinutes(setHours(addDays(today, dayOffset), hour), minute);

const getPatientName = (id: string) => patients.find((p) => p.id === id)?.name ?? id;

function makeAppointment(
  id: string,
  patientId: string,
  providerId: string,
  visitType: ClinicAppointment["visitType"],
  dayOffset: number,
  hour: number,
  minute: number,
  durationMinutes: number,
  room: string,
  status: AppointmentStatus = "Confirmed",
): ClinicAppointment {
  const start = slot(dayOffset, hour, minute);
  const end = new Date(start.getTime() + durationMinutes * 60_000);
  const provider = providers.find((p) => p.id === providerId) ?? providers[0];

  return {
    id,
    patientId,
    patientName: getPatientName(patientId),
    providerId: provider.id,
    providerName: provider.name,
    visitType,
    start,
    end,
    status,
    room,
  };
}

export const initialAppointments: ClinicAppointment[] = [
  makeAppointment("APT-301", "MRN-48210", "patel", "Annual Physical", 0, 9, 0, 45, "Room 4"),
  makeAppointment("APT-302", "MRN-48209", "brooks", "Follow-up", 0, 10, 0, 30, "Suite 302"),
  makeAppointment("APT-303", "MRN-48208", "alvarez", "Lab Review", 0, 11, 0, 30, "Room 6", "Scheduled"),
  makeAppointment("APT-304", "MRN-48200", "raman", "Annual Physical", 0, 13, 30, 45, "Suite 108"),
  makeAppointment("APT-305", "MRN-48189", "nguyen", "Office Visit", 0, 14, 30, 30, "Suite 315"),
  makeAppointment("APT-306", "MRN-48206", "patel", "Lab Review", 1, 9, 30, 30, "Room 2"),
  makeAppointment("APT-307", "MRN-48203", "brooks", "Follow-up", 1, 11, 0, 45, "Suite 302"),
  makeAppointment("APT-308", "MRN-48202", "patel", "Telehealth", 1, 14, 0, 30, "Virtual"),
  makeAppointment("APT-309", "MRN-48192", "raman", "Follow-up", 2, 10, 0, 30, "Suite 108"),
  makeAppointment("APT-310", "MRN-48207", "nguyen", "Office Visit", 2, 13, 0, 45, "Suite 315", "Scheduled"),
  makeAppointment("APT-311", "MRN-48199", "brooks", "Follow-up", 3, 9, 30, 30, "Suite 302"),
  makeAppointment("APT-312", "MRN-48204", "patel", "Lab Review", 3, 15, 0, 30, "Room 1"),
  makeAppointment("APT-313", "MRN-48193", "alvarez", "Telehealth", 4, 10, 30, 30, "Virtual"),
  makeAppointment("APT-314", "MRN-48195", "brooks", "Follow-up", -1, 11, 0, 30, "Suite 302"),
  makeAppointment("APT-315", "MRN-48188", "patel", "Annual Physical", -2, 14, 0, 45, "Room 3"),
];

export function hasScheduleConflict(
  appointments: readonly ClinicAppointment[],
  candidate: { providerId: string; start: Date; end: Date; excludeId?: string },
): ClinicAppointment | undefined {
  return appointments.find((appt) => {
    if (appt.status === "Canceled") return false;
    if (candidate.excludeId && appt.id === candidate.excludeId) return false;
    if (appt.providerId !== candidate.providerId) return false;
    return candidate.start < appt.end && candidate.end > appt.start;
  });
}
