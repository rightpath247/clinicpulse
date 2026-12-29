import { CalendarCheck, DollarSign, TrendingDown, TrendingUp, UserPlus, Users } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function MetricCards() {
  return (
    <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:shadow-xs xl:grid-cols-4">
      <Card>
        <CardHeader>
          <CardTitle>
            <div className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-lg border">
              <DollarSign className="size-4" />
            </div>
          </CardTitle>
          <CardDescription>Monthly Collections</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="text-3xl leading-none font-medium tracking-tight tabular-nums">$148,620</div>
            <Badge>
              <TrendingUp className="size-3" />
              +9.4%
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm">Insurance and patient copay payments</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            <div className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-lg border">
              <UserPlus className="size-4" />
            </div>
          </CardTitle>
          <CardDescription>New Patients</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="text-3xl leading-none font-medium tracking-tight tabular-nums">342</div>
            <Badge>
              <TrendingUp className="size-3" />
              +14.2%
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm">Intakes registered this month</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            <div className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-lg border">
              <Users className="size-4" />
            </div>
          </CardTitle>
          <CardDescription>Active Patients</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="text-3xl leading-none font-medium tracking-tight tabular-nums">4,892</div>
            <Badge>
              <TrendingUp className="size-3" />
              +6.1%
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm">Seen within the last 12 months</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            <div className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-lg border">
              <CalendarCheck className="size-4" />
            </div>
          </CardTitle>
          <CardDescription>No-Show Rate</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="text-3xl leading-none font-medium tracking-tight tabular-nums">4.2%</div>
            <Badge variant="outline">
              <TrendingDown className="size-3" />
              -1.3%
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm">Below 6.0% clinic target</p>
        </CardContent>
      </Card>
    </div>
  );
}
