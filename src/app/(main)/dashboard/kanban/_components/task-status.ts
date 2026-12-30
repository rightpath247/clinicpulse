import { Circle, CircleCheck, CircleDashed, CircleDot, CircleEllipsis, type LucideIcon } from "lucide-react";

import type { ColumnId } from "./types";

export const statusIcons: Record<ColumnId, LucideIcon> = {
  waiting: CircleDashed,
  triage: Circle,
  "with-doctor": CircleDot,
  observation: CircleEllipsis,
  discharged: CircleCheck,
};
