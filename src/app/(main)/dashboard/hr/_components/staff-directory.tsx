"use client";

import * as React from "react";

import { BadgeCheck, Clock, Plus, Search, Stethoscope, UserRound, Users } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type StaffCategory = "Doctor" | "Nurse" | "Front Desk" | "Billing";
type ShiftStatus = "On Shift" | "Off Shift" | "On Call";

interface StaffMember {
  id: string;
  name: string;
  category: StaffCategory;
  department: string;
  shift: string;
  credentials: string;
  licenseExpiry: string;
  email: string;
  extension: string;
  status: ShiftStatus;
}

const staffMembers: StaffMember[] = [
  {
    id: "STF-01",
    name: "Dr. Maya Patel",
    category: "Doctor",
    department: "Primary Care",
    shift: "Mon–Fri · 08:00–16:30",
    credentials: "MD, Board Certified Family Medicine",
    licenseExpiry: "2028-06-30",
    email: "m.patel@clinicpulse.org",
    extension: "Ext. 201",
    status: "On Shift",
  },
  {
    id: "STF-02",
    name: "Dr. Julian Brooks",
    category: "Doctor",
    department: "Cardiology",
    shift: "Mon–Thu · 08:30–17:00",
    credentials: "MD, FACC Cardiology",
    licenseExpiry: "2027-11-15",
    email: "j.brooks@clinicpulse.org",
    extension: "Ext. 308",
    status: "On Shift",
  },
  {
    id: "STF-03",
    name: "Dr. Elena Alvarez",
    category: "Doctor",
    department: "Internal Medicine",
    shift: "Tue–Fri · 09:00–17:00",
    credentials: "MD, Internal Medicine",
    licenseExpiry: "2028-03-01",
    email: "e.alvarez@clinicpulse.org",
    extension: "Ext. 221",
    status: "On Call",
  },
  {
    id: "STF-04",
    name: "Dr. Priya Raman",
    category: "Doctor",
    department: "Pediatrics",
    shift: "Mon–Fri · 08:00–15:30",
    credentials: "MD, FAAP Pediatrics",
    licenseExpiry: "2027-09-30",
    email: "p.raman@clinicpulse.org",
    extension: "Ext. 412",
    status: "On Shift",
  },
  {
    id: "STF-05",
    name: "Dr. David Nguyen",
    category: "Doctor",
    department: "Orthopedics",
    shift: "Mon, Wed, Fri · 09:00–16:00",
    credentials: "MD, Orthopedic Surgery",
    licenseExpiry: "2027-04-12",
    email: "d.nguyen@clinicpulse.org",
    extension: "Ext. 319",
    status: "Off Shift",
  },
  {
    id: "STF-06",
    name: "Kayla Reyes",
    category: "Nurse",
    department: "Internal Medicine",
    shift: "Mon–Fri · 07:00–15:30",
    credentials: "BSN, RN, Triage Certified",
    licenseExpiry: "2028-01-20",
    email: "k.reyes@clinicpulse.org",
    extension: "Ext. 214",
    status: "On Shift",
  },
  {
    id: "STF-07",
    name: "Marcus Chen",
    category: "Nurse",
    department: "Primary Care",
    shift: "Mon–Fri · 07:00–15:30",
    credentials: "BSN, RN, BLS / ACLS",
    licenseExpiry: "2027-10-05",
    email: "m.chen@clinicpulse.org",
    extension: "Ext. 205",
    status: "On Shift",
  },
  {
    id: "STF-08",
    name: "Hannah Brooks",
    category: "Nurse",
    department: "Cardiology",
    shift: "Tue–Sat · 08:00–16:30",
    credentials: "RN, Cardiac Care",
    licenseExpiry: "2027-08-19",
    email: "h.brooks@clinicpulse.org",
    extension: "Ext. 311",
    status: "On Call",
  },
  {
    id: "STF-09",
    name: "Jordan Ellis",
    category: "Front Desk",
    department: "Patient Access",
    shift: "Mon–Fri · 07:30–16:00",
    credentials: "CPAA, Scheduling Lead",
    licenseExpiry: "2028-05-14",
    email: "j.ellis@clinicpulse.org",
    extension: "Ext. 101",
    status: "On Shift",
  },
  {
    id: "STF-10",
    name: "Tessa Morgan",
    category: "Front Desk",
    department: "Patient Access",
    shift: "Mon–Fri · 08:00–16:30",
    credentials: "HIPAA Certified Coordinator",
    licenseExpiry: "2027-12-31",
    email: "t.morgan@clinicpulse.org",
    extension: "Ext. 104",
    status: "On Shift",
  },
  {
    id: "STF-11",
    name: "Elena Morales",
    category: "Billing",
    department: "Revenue Cycle",
    shift: "Mon–Fri · 08:30–17:00",
    credentials: "CPC, Clinic Administrator",
    licenseExpiry: "2028-02-28",
    email: "e.morales@clinicpulse.org",
    extension: "Ext. 501",
    status: "On Shift",
  },
];

function shiftBadgeVariant(status: ShiftStatus): "default" | "secondary" | "outline" {
  switch (status) {
    case "On Shift":
      return "secondary";
    case "On Call":
      return "default";
    case "Off Shift":
      return "outline";
  }
}

export function StaffDirectory() {
  const [search, setSearch] = React.useState("");
  const [category, setCategory] = React.useState<"all" | StaffCategory>("all");

  const filtered = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return staffMembers.filter((m) => {
      if (category !== "all" && m.category !== category) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.department.toLowerCase().includes(q) ||
        m.credentials.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q)
      );
    });
  }, [search, category]);

  const onShiftCount = staffMembers.filter((m) => m.status === "On Shift").length;
  const doctorsCount = staffMembers.filter((m) => m.category === "Doctor").length;
  const nursesCount = staffMembers.filter((m) => m.category === "Nurse").length;

  return (
    <div className="flex flex-col gap-4">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl leading-none tracking-tight">Staff Directory</h1>
          <p className="text-muted-foreground text-sm">
            Doctors, nurses, billing, and front desk team with departments, shifts, and credentials.
          </p>
        </div>
        <Button size="sm">
          <Plus data-icon="inline-start" />
          Add staff member
        </Button>
      </header>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardHeader>
            <CardDescription className="flex items-center gap-1.5">
              <Users className="size-4" />
              Total Staff
            </CardDescription>
            <CardTitle className="text-3xl tabular-nums">{staffMembers.length}</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground text-xs">Active clinic personnel</CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription className="flex items-center gap-1.5">
              <Stethoscope className="size-4" />
              Physicians
            </CardDescription>
            <CardTitle className="text-3xl tabular-nums">{doctorsCount}</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground text-xs">Across 5 specialties</CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription className="flex items-center gap-1.5">
              <BadgeCheck className="size-4" />
              Nursing Staff
            </CardDescription>
            <CardTitle className="text-3xl tabular-nums">{nursesCount}</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground text-xs">All RN licenses verified</CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription className="flex items-center gap-1.5">
              <Clock className="size-4" />
              On Shift Now
            </CardDescription>
            <CardTitle className="text-3xl tabular-nums">{onShiftCount}</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground text-xs">2 additional staff on call</CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle>Clinic Personnel</CardTitle>
            <CardDescription>Search by name, department, role, or credential.</CardDescription>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2" />
              <Input
                className="h-8 w-52 pl-8 sm:w-64"
                placeholder="Search staff..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Select value={category} onValueChange={(v) => setCategory(v as "all" | StaffCategory)}>
              <SelectTrigger size="sm" className="w-36" aria-label="Filter by role">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="all">All roles</SelectItem>
                  <SelectItem value="Doctor">Doctors</SelectItem>
                  <SelectItem value="Nurse">Nurses</SelectItem>
                  <SelectItem value="Front Desk">Front Desk</SelectItem>
                  <SelectItem value="Billing">Billing</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent className="px-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="border-t">
                <TableRow>
                  <TableHead className="px-4">Staff Member</TableHead>
                  <TableHead className="px-4">Role</TableHead>
                  <TableHead className="px-4">Department</TableHead>
                  <TableHead className="px-4">Shift</TableHead>
                  <TableHead className="px-4">Credentials</TableHead>
                  <TableHead className="px-4">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((member) => (
                  <TableRow key={member.id}>
                    <TableCell className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <span className="bg-muted flex size-8 shrink-0 items-center justify-center rounded-md border">
                          <UserRound className="text-muted-foreground size-4" />
                        </span>
                        <div className="grid min-w-0">
                          <span className="truncate font-medium">{member.name}</span>
                          <span className="text-muted-foreground text-xs">
                            {member.email} · {member.extension}
                          </span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="px-4 py-3">
                      <Badge variant="outline">{member.category}</Badge>
                    </TableCell>
                    <TableCell className="px-4 py-3 text-sm whitespace-nowrap">{member.department}</TableCell>
                    <TableCell className="text-muted-foreground px-4 py-3 text-xs whitespace-nowrap">
                      {member.shift}
                    </TableCell>
                    <TableCell className="px-4 py-3 text-sm">
                      <div>{member.credentials}</div>
                      <div className="text-muted-foreground text-xs tabular-nums">Exp. {member.licenseExpiry}</div>
                    </TableCell>
                    <TableCell className="px-4 py-3">
                      <Badge variant={shiftBadgeVariant(member.status)}>{member.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
