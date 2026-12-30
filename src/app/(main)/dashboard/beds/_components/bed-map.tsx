"use client";

import * as React from "react";

import { BedDouble, CheckCircle2, Sparkles, UserRound } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

type BedStatus = "Available" | "Occupied" | "Cleaning";

interface BedRecord {
  id: string;
  label: string;
  ward: "Primary Care Obs" | "Cardiology Unit" | "Pediatrics" | "Day Surgery";
  status: BedStatus;
  patientName?: string;
  mrn?: string;
  attending?: string;
  updatedAt: string;
}

const initialBeds: BedRecord[] = [
  { id: "PC-101", label: "Bed 101", ward: "Primary Care Obs", status: "Occupied", patientName: "Hannah Lindstrom", mrn: "MRN-48210", attending: "Dr. Maya Patel", updatedAt: "10 min ago" },
  { id: "PC-102", label: "Bed 102", ward: "Primary Care Obs", status: "Available", updatedAt: "24 min ago" },
  { id: "PC-103", label: "Bed 103", ward: "Primary Care Obs", status: "Cleaning", updatedAt: "5 min ago" },
  { id: "PC-104", label: "Bed 104", ward: "Primary Care Obs", status: "Available", updatedAt: "1 hr ago" },
  { id: "CA-201", label: "Bed 201", ward: "Cardiology Unit", status: "Occupied", patientName: "Daniel Kowalski", mrn: "MRN-48199", attending: "Dr. Julian Brooks", updatedAt: "14 min ago" },
  { id: "CA-202", label: "Bed 202", ward: "Cardiology Unit", status: "Occupied", patientName: "Marcus Delgado", mrn: "MRN-48209", attending: "Dr. Julian Brooks", updatedAt: "32 min ago" },
  { id: "CA-203", label: "Bed 203", ward: "Cardiology Unit", status: "Cleaning", updatedAt: "8 min ago" },
  { id: "CA-204", label: "Bed 204", ward: "Cardiology Unit", status: "Available", updatedAt: "45 min ago" },
  { id: "PE-301", label: "Bed 301", ward: "Pediatrics", status: "Occupied", patientName: "Chloe Tremblay", mrn: "MRN-48192", attending: "Dr. Priya Raman", updatedAt: "22 min ago" },
  { id: "PE-302", label: "Bed 302", ward: "Pediatrics", status: "Available", updatedAt: "2 hr ago" },
  { id: "PE-303", label: "Bed 303", ward: "Pediatrics", status: "Available", updatedAt: "1 hr ago" },
  { id: "PE-304", label: "Bed 304", ward: "Pediatrics", status: "Cleaning", updatedAt: "11 min ago" },
  { id: "DS-401", label: "Bay 401", ward: "Day Surgery", status: "Occupied", patientName: "Gabriel Novak", mrn: "MRN-48189", attending: "Dr. David Nguyen", updatedAt: "40 min ago" },
  { id: "DS-402", label: "Bay 402", ward: "Day Surgery", status: "Available", updatedAt: "1 hr ago" },
  { id: "DS-403", label: "Bay 403", ward: "Day Surgery", status: "Available", updatedAt: "3 hr ago" },
  { id: "DS-404", label: "Bay 404", ward: "Day Surgery", status: "Cleaning", updatedAt: "6 min ago" },
];

const wards = ["Primary Care Obs", "Cardiology Unit", "Pediatrics", "Day Surgery"] as const;

function statusCardClass(status: BedStatus) {
  switch (status) {
    case "Available":
      return "border-emerald-500/30 bg-emerald-500/5";
    case "Occupied":
      return "border-primary/30 bg-primary/5";
    case "Cleaning":
      return "border-amber-500/30 bg-amber-500/5";
  }
}

function statusBadgeVariant(status: BedStatus): "default" | "secondary" | "outline" {
  switch (status) {
    case "Available":
      return "secondary";
    case "Occupied":
      return "default";
    case "Cleaning":
      return "outline";
  }
}

export function BedMap() {
  const [beds, setBeds] = React.useState<BedRecord[]>(initialBeds);
  const [statusFilter, setStatusFilter] = React.useState<"all" | BedStatus>("all");

  const availableCount = beds.filter((b) => b.status === "Available").length;
  const occupiedCount = beds.filter((b) => b.status === "Occupied").length;
  const cleaningCount = beds.filter((b) => b.status === "Cleaning").length;

  function updateBedStatus(id: string, status: BedStatus) {
    setBeds((prev) =>
      prev.map((bed) =>
        bed.id === id
          ? {
              ...bed,
              status,
              patientName: status === "Occupied" ? bed.patientName ?? "Assigned patient" : undefined,
              mrn: status === "Occupied" ? bed.mrn : undefined,
              updatedAt: "Just now",
            }
          : bed,
      ),
    );
  }

  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl leading-none tracking-tight">Bed Map</h1>
          <p className="text-muted-foreground text-sm">
            Ward-by-ward bed status across Available, Occupied, and Cleaning bays.
          </p>
        </div>
        <Tabs value={statusFilter} onValueChange={(v) => setStatusFilter(v as "all" | BedStatus)}>
          <TabsList>
            <TabsTrigger value="all">All ({beds.length})</TabsTrigger>
            <TabsTrigger value="Available">Available ({availableCount})</TabsTrigger>
            <TabsTrigger value="Occupied">Occupied ({occupiedCount})</TabsTrigger>
            <TabsTrigger value="Cleaning">Cleaning ({cleaningCount})</TabsTrigger>
          </TabsList>
        </Tabs>
      </header>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader>
            <CardDescription className="flex items-center gap-1.5">
              <CheckCircle2 className="size-4" />
              Available
            </CardDescription>
            <CardTitle className="text-3xl tabular-nums">{availableCount}</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground text-xs">Ready for immediate intake</CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription className="flex items-center gap-1.5">
              <BedDouble className="size-4" />
              Occupied
            </CardDescription>
            <CardTitle className="text-3xl tabular-nums">{occupiedCount}</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground text-xs">
            {Math.round((occupiedCount / beds.length) * 100)}% current occupancy
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription className="flex items-center gap-1.5">
              <Sparkles className="size-4" />
              Cleaning
            </CardDescription>
            <CardTitle className="text-3xl tabular-nums">{cleaningCount}</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground text-xs">Housekeeping turnover in progress</CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        {wards.map((ward) => {
          const wardBeds = beds.filter(
            (b) => b.ward === ward && (statusFilter === "all" || b.status === statusFilter),
          );
          if (wardBeds.length === 0) return null;

          return (
            <Card key={ward}>
              <CardHeader>
                <CardTitle>{ward}</CardTitle>
                <CardDescription>
                  {beds.filter((b) => b.ward === ward && b.status === "Available").length} available of{" "}
                  {beds.filter((b) => b.ward === ward).length} beds
                </CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {wardBeds.map((bed) => (
                  <div
                    key={bed.id}
                    className={`flex flex-col justify-between gap-3 rounded-lg border p-3.5 ${statusCardClass(bed.status)}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-medium">{bed.label}</div>
                        <div className="text-muted-foreground text-xs">{bed.id}</div>
                      </div>
                      <Badge variant={statusBadgeVariant(bed.status)}>{bed.status}</Badge>
                    </div>

                    {bed.patientName ? (
                      <div className="flex items-center gap-2 text-sm">
                        <UserRound className="text-muted-foreground size-4 shrink-0" />
                        <div className="min-w-0">
                          <div className="truncate font-medium">{bed.patientName}</div>
                          <div className="text-muted-foreground truncate text-xs">
                            {bed.mrn ? `${bed.mrn} · ` : ""}
                            {bed.attending ?? "Attending assigned"}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <p className="text-muted-foreground text-xs">
                        {bed.status === "Cleaning" ? "Sanitizing & restocking bay" : "No patient assigned"}
                      </p>
                    )}

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <span className="text-muted-foreground text-xs">{bed.updatedAt}</span>
                      <Select value={bed.status} onValueChange={(v) => updateBedStatus(bed.id, v as BedStatus)}>
                        <SelectTrigger size="sm" className="h-7 w-28 text-xs" aria-label={`Update ${bed.label}`}>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectItem value="Available">Available</SelectItem>
                            <SelectItem value="Occupied">Occupied</SelectItem>
                            <SelectItem value="Cleaning">Cleaning</SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
