"use client";

import * as React from "react";

import { format, parseISO } from "date-fns";
import {
  Activity,
  AlertTriangle,
  CalendarClock,
  ChevronDownIcon,
  Droplets,
  HeartPulse,
  ListFilter,
  Mail,
  MapPin,
  Phone,
  Pill,
  Scissors,
  Search,
  Shield,
  Stethoscope,
  UserRound,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { PatientRecord, PatientStatus } from "@/data/patients";

const statusOptions: readonly ("all" | PatientStatus)[] = ["all", "Active", "Follow-up", "Discharged"];
const departmentOptions = [
  "all",
  "Primary Care",
  "Cardiology",
  "Pediatrics",
  "Internal Medicine",
  "Orthopedics",
] as const;

function billingBadgeVariant(billing: PatientRecord["billing"]): "default" | "secondary" | "destructive" | "outline" {
  switch (billing) {
    case "Paid":
      return "secondary";
    case "Denied":
      return "destructive";
    case "Pending":
    case "Self-Pay":
      return "outline";
  }
}

export function PatientRegistryWorkspace({ patients }: { readonly patients: readonly PatientRecord[] }) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<"all" | PatientStatus>("all");
  const [departmentFilter, setDepartmentFilter] = React.useState<string>("all");
  const [selectedPatient, setSelectedPatient] = React.useState<PatientRecord | null>(null);

  const filteredPatients = React.useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return patients.filter((p) => {
      if (statusFilter !== "all" && p.status !== statusFilter) return false;
      if (departmentFilter !== "all" && p.department !== departmentFilter) return false;
      if (!query) return true;
      return (
        p.name.toLowerCase().includes(query) ||
        p.id.toLowerCase().includes(query) ||
        p.email.toLowerCase().includes(query) ||
        p.primaryProvider.toLowerCase().includes(query) ||
        p.plan.toLowerCase().includes(query) ||
        p.conditions.some((c) => c.toLowerCase().includes(query))
      );
    });
  }, [patients, searchQuery, statusFilter, departmentFilter]);

  return (
    <section>
      <Card>
        <CardHeader>
          <CardTitle className="leading-none">Patient Directory</CardTitle>
          <CardDescription>
            Select any patient row to open their complete clinical profile and visit timeline.
          </CardDescription>
          <CardAction>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2" />
                <Input
                  className="h-7 w-48 pl-8 md:w-64"
                  placeholder="Search name, MRN, condition..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    <ListFilter data-icon="inline-start" />
                    {statusFilter === "all" ? "Status" : statusFilter}
                    <ChevronDownIcon data-icon="inline-end" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-40">
                  <DropdownMenuRadioGroup
                    value={statusFilter}
                    onValueChange={(value) => setStatusFilter(value as "all" | PatientStatus)}
                  >
                    {statusOptions.map((option) => (
                      <DropdownMenuRadioItem key={option} value={option}>
                        {option === "all" ? "All statuses" : option}
                      </DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    <Stethoscope data-icon="inline-start" />
                    {departmentFilter === "all" ? "Department" : departmentFilter}
                    <ChevronDownIcon data-icon="inline-end" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-44">
                  <DropdownMenuRadioGroup value={departmentFilter} onValueChange={setDepartmentFilter}>
                    {departmentOptions.map((option) => (
                      <DropdownMenuRadioItem key={option} value={option}>
                        {option === "all" ? "All departments" : option}
                      </DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </CardAction>
        </CardHeader>

        <CardContent className="px-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="border-t">
                <TableRow>
                  <TableHead className="px-4">Patient</TableHead>
                  <TableHead className="px-4">DOB / Age</TableHead>
                  <TableHead className="px-4">Provider</TableHead>
                  <TableHead className="px-4">Department</TableHead>
                  <TableHead className="px-4">Care Status</TableHead>
                  <TableHead className="px-4">Insurance</TableHead>
                  <TableHead className="px-4">Claim Status</TableHead>
                  <TableHead className="px-4 text-right">Profile</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPatients.length ? (
                  filteredPatients.map((patient) => (
                    <TableRow
                      key={patient.id}
                      className="hover:bg-muted/50 cursor-pointer"
                      onClick={() => setSelectedPatient(patient)}
                    >
                      <TableCell className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <span className="bg-muted flex size-8 shrink-0 items-center justify-center rounded-md border">
                            <UserRound className="text-muted-foreground size-4" />
                          </span>
                          <div className="grid min-w-0">
                            <span className="truncate text-sm font-medium">{patient.name}</span>
                            <span className="text-muted-foreground truncate text-xs">{patient.id}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="px-4 py-3 text-sm whitespace-nowrap">
                        <div>{format(parseISO(patient.dob), "MMM d, yyyy")}</div>
                        <div className="text-muted-foreground text-xs">
                          {patient.age}y · {patient.sex}
                        </div>
                      </TableCell>
                      <TableCell className="px-4 py-3 text-sm whitespace-nowrap">{patient.primaryProvider}</TableCell>
                      <TableCell className="px-4 py-3 text-sm whitespace-nowrap">{patient.department}</TableCell>
                      <TableCell className="px-4 py-3">
                        <Badge variant="outline" className="text-muted-foreground">
                          {patient.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="px-4 py-3 text-sm whitespace-nowrap">{patient.plan}</TableCell>
                      <TableCell className="px-4 py-3">
                        <Badge variant={billingBadgeVariant(patient.billing)}>{patient.billing}</Badge>
                      </TableCell>
                      <TableCell className="px-4 py-3 text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedPatient(patient);
                          }}
                        >
                          View profile
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={8} className="text-muted-foreground h-24 text-center">
                      No matching patients found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
          <div className="text-muted-foreground px-4 pt-3 text-xs">
            Showing {filteredPatients.length} of {patients.length} patients
          </div>
        </CardContent>
      </Card>

      <Sheet open={Boolean(selectedPatient)} onOpenChange={(open) => !open && setSelectedPatient(null)}>
        <SheetContent className="w-full overflow-y-auto sm:max-w-xl">
          {selectedPatient && (
            <div className="flex flex-col gap-5 pb-6">
              <SheetHeader>
                <div className="flex items-start justify-between gap-3 pr-6">
                  <div>
                    <SheetTitle className="text-xl">{selectedPatient.name}</SheetTitle>
                    <SheetDescription>
                      {selectedPatient.id} · {selectedPatient.age}y {selectedPatient.sex} · Blood Type{" "}
                      {selectedPatient.bloodType}
                    </SheetDescription>
                  </div>
                  <Badge variant="outline">{selectedPatient.status}</Badge>
                </div>
              </SheetHeader>

              <Tabs defaultValue="demographics" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="demographics">Profile</TabsTrigger>
                  <TabsTrigger value="clinical">Clinical History</TabsTrigger>
                  <TabsTrigger value="timeline">Visit Timeline</TabsTrigger>
                </TabsList>

                <TabsContent value="demographics" className="mt-4 space-y-4">
                  <div className="bg-muted/40 grid grid-cols-2 gap-3 rounded-lg border p-3 text-sm">
                    <div>
                      <div className="text-muted-foreground text-xs">Date of Birth</div>
                      <div className="font-medium">{format(parseISO(selectedPatient.dob), "MMMM d, yyyy")}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground text-xs">Blood Type</div>
                      <div className="flex items-center gap-1 font-medium">
                        <Droplets className="text-muted-foreground size-3.5" />
                        {selectedPatient.bloodType}
                      </div>
                    </div>
                    <div>
                      <div className="text-muted-foreground text-xs">Primary Provider</div>
                      <div className="font-medium">{selectedPatient.primaryProvider}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground text-xs">Department</div>
                      <div className="font-medium">{selectedPatient.department}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground text-xs">Insurance Plan</div>
                      <div className="flex items-center gap-1 font-medium">
                        <Shield className="text-muted-foreground size-3.5" />
                        {selectedPatient.plan}
                      </div>
                    </div>
                    <div>
                      <div className="text-muted-foreground text-xs">Claim Status</div>
                      <Badge variant={billingBadgeVariant(selectedPatient.billing)} className="mt-0.5">
                        {selectedPatient.billing}
                      </Badge>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-2.5 text-sm">
                    <h3 className="font-medium">Contact &amp; Demographics</h3>
                    <div className="flex items-center gap-2">
                      <Phone className="text-muted-foreground size-4 shrink-0" />
                      <span>{selectedPatient.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="text-muted-foreground size-4 shrink-0" />
                      <span>{selectedPatient.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="text-muted-foreground size-4 shrink-0" />
                      <span>{selectedPatient.address}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="text-muted-foreground size-4 shrink-0" />
                      <span>Emergency: {selectedPatient.emergencyContact}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CalendarClock className="text-muted-foreground size-4 shrink-0" />
                      <span>Registered {format(parseISO(selectedPatient.joined), "MMMM d, yyyy")}</span>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="clinical" className="mt-4 space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <AlertTriangle className="text-destructive size-4" />
                      Allergies
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selectedPatient.allergies.map((allergy) => (
                        <Badge
                          key={allergy}
                          variant={allergy.toLowerCase().includes("no known") ? "outline" : "destructive"}
                        >
                          {allergy}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <HeartPulse className="text-muted-foreground size-4" />
                      Conditions
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selectedPatient.conditions.map((condition) => (
                        <Badge key={condition} variant="secondary">
                          {condition}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <Pill className="text-muted-foreground size-4" />
                      Medications
                    </div>
                    {selectedPatient.medications.length ? (
                      <div className="space-y-2">
                        {selectedPatient.medications.map((med) => (
                          <div
                            key={`${med.name}-${med.dosage}`}
                            className="flex items-center justify-between rounded-md border px-3 py-2 text-sm"
                          >
                            <span className="font-medium">{med.name}</span>
                            <span className="text-muted-foreground text-xs">
                              {med.dosage} · {med.frequency}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-muted-foreground text-sm">No active medications on file.</p>
                    )}
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <Scissors className="text-muted-foreground size-4" />
                      Surgical History
                    </div>
                    {selectedPatient.surgeries.length ? (
                      <ul className="space-y-1.5 text-sm">
                        {selectedPatient.surgeries.map((surgery) => (
                          <li
                            key={`${surgery.procedure}-${surgery.year}`}
                            className="flex items-center justify-between rounded-md border px-3 py-2"
                          >
                            <span>{surgery.procedure}</span>
                            <span className="text-muted-foreground text-xs tabular-nums">{surgery.year}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-muted-foreground text-sm">No prior surgeries recorded.</p>
                    )}
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <Activity className="text-muted-foreground size-4" />
                      Family History
                    </div>
                    <ul className="text-muted-foreground list-disc space-y-1 pl-5 text-sm">
                      {selectedPatient.familyHistory.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </TabsContent>

                <TabsContent value="timeline" className="mt-4 space-y-3">
                  {selectedPatient.visitTimeline.map((visit) => (
                    <div key={visit.id} className="space-y-1.5 rounded-lg border p-3.5 text-sm">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-medium">{visit.reason}</span>
                        <Badge variant="outline">{visit.type}</Badge>
                      </div>
                      <div className="text-muted-foreground text-xs">
                        {format(parseISO(visit.date), "MMMM d, yyyy")} · {visit.provider} · {visit.department}
                      </div>
                      <p className="text-muted-foreground pt-1 text-sm">{visit.notes}</p>
                    </div>
                  ))}
                </TabsContent>
              </Tabs>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </section>
  );
}
