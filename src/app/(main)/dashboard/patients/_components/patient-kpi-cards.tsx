import { ArrowUpRight, TrendingDown, TrendingUp } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardAction, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
import type { PatientRecord } from "@/data/patients";

export function PatientKpiCards({ patients }: { readonly patients: readonly PatientRecord[] }) {
  const totalPatients = patients.length;
  const activeCount = patients.filter((p) => p.status === "Active").length;
  const followUpCount = patients.filter((p) => p.status === "Follow-up").length;
  const claimAttentionCount = patients.filter((p) => p.billing === "Pending" || p.billing === "Denied").length;
  const activeRate = totalPatients > 0 ? Math.round((activeCount / totalPatients) * 100) : 0;

  return (
    <section className="space-y-5">
      <div className="space-y-1">
        <h1 className="text-3xl tracking-tight">Patient Registry</h1>
        <p className="text-muted-foreground text-sm">
          Central directory of clinic patients with registration trends, care status, and clinical profiles.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardHeader>
            <CardDescription>Registered Patients</CardDescription>
            <CardAction>
              <ArrowUpRight className="text-muted-foreground size-4" />
            </CardAction>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="text-3xl leading-none tracking-tight tabular-nums">{totalPatients}</span>
              <Badge
                variant="outline"
                className="border-green-200 bg-green-500/10 text-green-700 dark:border-green-900/40 dark:bg-green-500/15 dark:text-green-300"
              >
                <TrendingUp />
                +14%
              </Badge>
            </div>
            <p className="text-muted-foreground text-sm">Synced with Overview records</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardDescription>Active Care</CardDescription>
            <CardAction>
              <ArrowUpRight className="text-muted-foreground size-4" />
            </CardAction>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="text-3xl leading-none tracking-tight tabular-nums">{activeCount}</span>
              <Badge
                variant="outline"
                className="border-green-200 bg-green-500/10 text-green-700 dark:border-green-900/40 dark:bg-green-500/15 dark:text-green-300"
              >
                <TrendingUp />
                {activeRate}%
              </Badge>
            </div>
            <p className="text-muted-foreground text-sm">Currently enrolled in active care</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardDescription>Follow-up Scheduled</CardDescription>
            <CardAction>
              <ArrowUpRight className="text-muted-foreground size-4" />
            </CardAction>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="text-3xl leading-none tracking-tight tabular-nums">{followUpCount}</span>
              <Badge variant="outline" className="text-muted-foreground">
                Active queue
              </Badge>
            </div>
            <p className="text-muted-foreground text-sm">Awaiting lab review or check-in</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardDescription>Claims Needing Review</CardDescription>
            <CardAction>
              <ArrowUpRight className="text-muted-foreground size-4" />
            </CardAction>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="text-3xl leading-none tracking-tight tabular-nums">{claimAttentionCount}</span>
              <Badge variant="outline" className="border-destructive/20 bg-destructive/10 text-destructive">
                <TrendingDown />
                Action
              </Badge>
            </div>
            <p className="text-muted-foreground text-sm">Pending or denied insurance claims</p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
