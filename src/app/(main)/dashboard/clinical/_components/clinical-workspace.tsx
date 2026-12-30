"use client";

import * as React from "react";

import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  ClipboardPenLine,
  FlaskConical,
  HeartPulse,
  Pill,
  ShieldAlert,
  Thermometer,
  UserRound,
  Wind,
} from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import type { PatientRecord } from "@/data/patients";

import { getPatientClinicalChart, type LabFlag } from "./clinical-data";

function labFlagBadgeVariant(flag: LabFlag): "default" | "secondary" | "destructive" | "outline" {
  switch (flag) {
    case "High":
    case "Low":
      return "destructive";
    case "Normal":
      return "secondary";
  }
}

export function ClinicalWorkspace({ patients }: { readonly patients: readonly PatientRecord[] }) {
  const [selectedId, setSelectedId] = React.useState<string>(patients[2]?.id ?? patients[0]?.id ?? "");
  const [draftNote, setDraftNote] = React.useState("");
  const [savedMessage, setSavedMessage] = React.useState<string | null>(null);

  const patient = React.useMemo(
    () => patients.find((p) => p.id === selectedId) ?? patients[0],
    [patients, selectedId],
  );

  if (!patient) {
    return null;
  }

  const chart = getPatientClinicalChart(patient);
  const hasAllergies = !patient.allergies.every((a) => a.toLowerCase().includes("no known"));
  const abnormalLabsCount = chart.labs.filter((lab) => lab.flag !== "Normal").length;

  function handleSaveDraft() {
    if (!draftNote.trim()) return;
    setSavedMessage(`Draft SOAP addendum saved for ${patient.name} (${patient.id}).`);
    setDraftNote("");
  }

  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <Card>
        <CardHeader className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-3">
            <span className="bg-muted flex size-11 shrink-0 items-center justify-center rounded-lg border">
              <UserRound className="text-muted-foreground size-5" />
            </span>
            <div className="min-w-0 space-y-1">
              <CardTitle className="flex flex-wrap items-center gap-2 text-xl">
                <span>{patient.name}</span>
                <Badge variant="outline">{patient.id}</Badge>
                <Badge variant="secondary">{patient.status}</Badge>
              </CardTitle>
              <CardDescription>
                {patient.age}y {patient.sex} · Blood Type {patient.bloodType} · {patient.primaryProvider} (
                {patient.department}) · {patient.plan}
              </CardDescription>
            </div>
          </div>

          <div className="flex flex-col gap-1.5 sm:w-80">
            <span className="text-muted-foreground text-xs font-medium">Switch patient</span>
            <Select
              value={patient.id}
              onValueChange={(value) => {
                setSelectedId(value);
                setSavedMessage(null);
                setDraftNote("");
              }}
            >
              <SelectTrigger className="w-full" aria-label="Select patient">
                <SelectValue placeholder="Select a patient" />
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
        </CardHeader>
      </Card>

      {hasAllergies ? (
        <Alert variant="destructive">
          <ShieldAlert />
          <AlertTitle>Allergy Alert — Review Before Prescribing</AlertTitle>
          <AlertDescription className="flex flex-wrap items-center gap-2 pt-1">
            {patient.allergies.map((allergy) => (
              <Badge key={allergy} variant="destructive">
                {allergy}
              </Badge>
            ))}
          </AlertDescription>
        </Alert>
      ) : (
        <Alert>
          <CheckCircle2 />
          <AlertTitle>No Known Drug Allergies</AlertTitle>
          <AlertDescription>Verified on file for {patient.name}.</AlertDescription>
        </Alert>
      )}

      <Tabs defaultValue="vitals" className="w-full">
        <TabsList className="grid w-full grid-cols-2 sm:w-fit sm:grid-cols-4">
          <TabsTrigger value="vitals" className="gap-1.5">
            <HeartPulse className="size-4" />
            Vitals
          </TabsTrigger>
          <TabsTrigger value="labs" className="gap-1.5">
            <FlaskConical className="size-4" />
            Labs
            {abnormalLabsCount > 0 && (
              <Badge variant="destructive" className="ml-1 h-5 px-1.5 text-[10px]">
                {abnormalLabsCount}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="prescriptions" className="gap-1.5">
            <Pill className="size-4" />
            Prescriptions
          </TabsTrigger>
          <TabsTrigger value="soap" className="gap-1.5">
            <ClipboardPenLine className="size-4" />
            SOAP Notes
          </TabsTrigger>
        </TabsList>

        <TabsContent value="vitals" className="mt-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <Card>
              <CardHeader>
                <CardDescription>Blood Pressure</CardDescription>
                <CardTitle className="flex items-center justify-between text-3xl tabular-nums">
                  <span>{chart.vitals.bloodPressure}</span>
                  <Badge variant={chart.vitals.bpStatus === "Normal" ? "secondary" : "destructive"}>
                    {chart.vitals.bpStatus}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground text-xs">
                mmHg · Recorded {chart.vitals.recordedAt}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardDescription className="flex items-center gap-1.5">
                  <Activity className="size-3.5" />
                  Heart Rate
                </CardDescription>
                <CardTitle className="text-3xl tabular-nums">{chart.vitals.heartRate} bpm</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground text-xs">Normal adult range: 60–100 bpm</CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardDescription className="flex items-center gap-1.5">
                  <Wind className="size-3.5" />
                  Oxygen Saturation (SpO2)
                </CardDescription>
                <CardTitle className="text-3xl tabular-nums">{chart.vitals.spO2}%</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground text-xs">On room air · Normal ≥ 95%</CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardDescription className="flex items-center gap-1.5">
                  <Thermometer className="size-3.5" />
                  Temperature
                </CardDescription>
                <CardTitle className="text-3xl tabular-nums">{chart.vitals.temperature}</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground text-xs">Oral · Afebrile</CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardDescription>Respiratory Rate</CardDescription>
                <CardTitle className="text-3xl tabular-nums">{chart.vitals.respRate} /min</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground text-xs">Normal adult range: 12–20 /min</CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardDescription>Weight / BMI</CardDescription>
                <CardTitle className="text-3xl tabular-nums">
                  {chart.vitals.weight}{" "}
                  <span className="text-muted-foreground text-lg font-normal">({chart.vitals.bmi})</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground text-xs">Active conditions: {patient.conditions.join(", ")}</CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="labs" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Lab Results</CardTitle>
              <CardDescription>
                Recent diagnostic panels with automatic High / Low abnormal value flags.
              </CardDescription>
            </CardHeader>
            <CardContent className="px-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader className="border-t">
                    <TableRow>
                      <TableHead className="px-4">Test</TableHead>
                      <TableHead className="px-4">Result</TableHead>
                      <TableHead className="px-4">Reference Range</TableHead>
                      <TableHead className="px-4">Flag</TableHead>
                      <TableHead className="px-4">Collected</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {chart.labs.map((lab) => (
                      <TableRow key={lab.id}>
                        <TableCell className="px-4 font-medium">{lab.test}</TableCell>
                        <TableCell className="px-4 tabular-nums">
                          <span className={lab.flag !== "Normal" ? "text-destructive font-semibold" : undefined}>
                            {lab.value} {lab.unit}
                          </span>
                        </TableCell>
                        <TableCell className="text-muted-foreground px-4 tabular-nums">
                          {lab.reference} {lab.unit}
                        </TableCell>
                        <TableCell className="px-4">
                          <Badge variant={labFlagBadgeVariant(lab.flag)} className="gap-1">
                            {lab.flag !== "Normal" && <AlertTriangle className="size-3" />}
                            {lab.flag}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-muted-foreground px-4">{lab.collectedAt}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="prescriptions" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Active Prescriptions</CardTitle>
              <CardDescription>Current medications on file for {patient.name}.</CardDescription>
            </CardHeader>
            <CardContent>
              {patient.medications.length > 0 ? (
                <div className="space-y-3">
                  {patient.medications.map((med) => (
                    <div
                      key={`${med.name}-${med.dosage}`}
                      className="flex flex-col justify-between gap-2 rounded-lg border p-4 sm:flex-row sm:items-center"
                    >
                      <div className="space-y-0.5">
                        <div className="font-medium">{med.name}</div>
                        <div className="text-muted-foreground text-sm">
                          {med.dosage} · {med.frequency}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary">Active</Badge>
                        <Button variant="outline" size="sm">
                          Request refill
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground text-sm">No active prescriptions recorded for this patient.</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="soap" className="mt-4 space-y-4">
          {chart.soapNotes.map((note) => (
            <Card key={`${note.date}-${note.provider}`}>
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <CardTitle>{note.encounterType} — SOAP Note</CardTitle>
                    <CardDescription>
                      {note.date} · {note.provider}
                    </CardDescription>
                  </div>
                  <Badge variant="outline">Signed</Badge>
                </div>
              </CardHeader>
              <CardContent className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-1 rounded-lg border p-3.5">
                  <div className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">Subjective</div>
                  <p className="text-sm">{note.subjective}</p>
                </div>
                <div className="space-y-1 rounded-lg border p-3.5">
                  <div className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">Objective</div>
                  <p className="text-sm">{note.objective}</p>
                </div>
                <div className="space-y-1 rounded-lg border p-3.5">
                  <div className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">Assessment</div>
                  <p className="text-sm">{note.assessment}</p>
                </div>
                <div className="space-y-1 rounded-lg border p-3.5">
                  <div className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">Plan</div>
                  <p className="text-sm">{note.plan}</p>
                </div>
              </CardContent>
            </Card>
          ))}

          <Card>
            <CardHeader>
              <CardTitle>Add Encounter Addendum</CardTitle>
              <CardDescription>Draft a quick SOAP follow-up note for {patient.name}.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Textarea
                rows={4}
                placeholder="S: ... O: ... A: ... P: ..."
                value={draftNote}
                onChange={(e) => setDraftNote(e.target.value)}
              />
              <Separator />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-muted-foreground text-xs">
                  {savedMessage ?? "Notes stay in local session state for this prototype."}
                </span>
                <Button size="sm" onClick={handleSaveDraft} disabled={!draftNote.trim()}>
                  Save draft addendum
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
