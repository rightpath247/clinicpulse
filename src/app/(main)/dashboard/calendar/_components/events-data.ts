import type { AppointmentRow } from "@/lib/appointments";

export interface ProviderProfile {
  id: string;
  name: string;
  department: string;
  hours: string;
  availableDays: string;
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

export function hasScheduleConflict(
  appointments: readonly AppointmentRow[],
  candidate: { providerName: string; start: Date; end: Date },
): AppointmentRow | undefined {
  return appointments.find((appt) => {
    if (appt.status === "Canceled") return false;
    if (appt.provider !== candidate.providerName) return false;
    const apptStart = new Date(appt.appointment_at);
    const apptEnd = new Date(apptStart.getTime() + appt.duration_minutes * 60_000);
    return candidate.start < apptEnd && candidate.end > apptStart;
  });
}
