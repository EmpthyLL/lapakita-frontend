import { Badge } from "@/components/ui/badge";
import { getStallConstantLabel } from "@/lib/data/schema/stall/constants/labels";
import type { StallOperatingHoursDetail } from "@/lib/data/schema/stall/get_stall_detail";
import { CalendarDays, Clock } from "lucide-react";

export function StallOperatingHours({
  operatingHours,
  parentComplexName,
  isTemporary = false,
}: {
  operatingHours: StallOperatingHoursDetail;
  parentComplexName?: string;
  isTemporary?: boolean;
}) {
  const show24HoursBadge = !isTemporary && operatingHours.is24Hours === true;
  const hoursLabel =
    operatingHours.openingTime && operatingHours.closingTime
      ? `${operatingHours.openingTime} – ${operatingHours.closingTime}`
      : "Hours not specified";

  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Clock className="h-4 w-4 text-primary" />
          Operating Hours
        </div>
        <Badge
          variant={show24HoursBadge ? "success" : "info"}
          className="h-auto px-2.5 py-0.5 text-xs"
        >
          {show24HoursBadge
            ? "Open 24 hours"
            : hoursLabel}
        </Badge>
      </div>

      {operatingHours.operatingDays?.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <CalendarDays className="mr-0.5 h-3.5 w-3.5 text-muted-foreground" />
          {operatingHours.operatingDays.map((day) => (
            <Badge
              key={day}
              variant="secondary"
              className="h-auto px-2 py-0.5 text-xs capitalize"
            >
              {getStallConstantLabel("eventOperatingDays", day)}
            </Badge>
          ))}
          {operatingHours.operatingDaysCount > 0 && (
            <span className="ml-1 text-xs text-muted-foreground">
              ({operatingHours.operatingDaysCount} days/week)
            </span>
          )}
        </div>
      )}

      {parentComplexName && (
        <p className="mt-2.5 text-xs text-muted-foreground">
          Bound by {parentComplexName}&apos;s shared management schedule.
        </p>
      )}
    </div>
  );
}
