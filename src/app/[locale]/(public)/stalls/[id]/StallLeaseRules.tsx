import { Badge } from "@/components/ui/badge";
import type { StartDateValue } from "@/lib/data/schema/stall/constants/types";
import type { StallDetail } from "@/lib/data/schema/stall/get_stall_detail";
import {
  CalendarClock,
  FileText,
  Repeat,
} from "lucide-react";

function ordinal(n: number) {
  const suffixes = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return `${n}${suffixes[(v - 20) % 10] ?? suffixes[v] ?? suffixes[0]}`;
}

function formatStartDate(opt: StartDateValue | number) {
  if (opt === "eom") return "End of month";
  const day = Number(opt);
  return Number.isFinite(day) ? ordinal(day) : String(opt);
}

function sortStartDates(options: (StartDateValue | number)[]) {
  return [...options].sort((a, b) => {
    if (a === "eom") return 1;
    if (b === "eom") return -1;
    return Number(a) - Number(b);
  });
}

export function StallLeaseRules({ stall }: { stall: StallDetail }) {
  if (stall.permanenceType === "temporary") {
    return (
      <div>
        <h2 className="text-lg font-semibold text-foreground">Booking Terms</h2>

        <div className="mt-4 rounded-xl border border-border bg-card p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <FileText className="h-4 w-4 text-primary" />
            Utility Terms
          </div>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {stall.leaseRules.utilityTerms}
          </p>
        </div>

        {stall.houseRules.length > 0 && (
          <div className="mt-4 rounded-xl border border-border bg-card p-4">
            <p className="text-sm font-semibold text-foreground">Booth Rules</p>
            <ul className="mt-2 space-y-1.5">
              {stall.houseRules.map((rule) => (
                <li
                  key={rule}
                  className="flex items-start gap-2 text-sm text-muted-foreground"
                >
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" />
                  {rule}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  }

  // permanent / semi-permanent share the same lease-rules shape
  const { leaseRules } = stall;
  const sortedStartDates = sortStartDates(
    leaseRules.startDateOptions as (StartDateValue | number)[],
  );

  return (
    <div>
      <h2 className="text-lg font-semibold text-foreground">Lease Terms</h2>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Repeat className="h-4 w-4 text-primary" />
            Minimum Lease Period
          </div>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {leaseRules.minimumLeaseMonths} months
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <CalendarClock className="h-4 w-4 text-primary" />
            Available Start Dates
          </div>
          <p className="mt-1.5 text-xs text-muted-foreground">
            The owner allows move-in on these days:
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {sortedStartDates.map((opt) => (
              <Badge
                key={String(opt)}
                variant="primary"
                className="h-auto px-2.5 py-1 text-xs font-medium"
              >
                {formatStartDate(opt)}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-border bg-card p-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <FileText className="h-4 w-4 text-primary" />
          Utility Terms
        </div>
        <p className="mt-1.5 text-sm text-muted-foreground">
          {leaseRules.utilityTerms}
        </p>
      </div>

      {stall.houseRules.length > 0 && (
        <div className="mt-4 rounded-xl border border-border bg-card p-4">
          <p className="text-sm font-semibold text-foreground">House Rules</p>
          <ul className="mt-2 space-y-1.5">
            {stall.houseRules.map((rule) => (
              <li
                key={rule}
                className="flex items-start gap-2 text-sm text-muted-foreground"
              >
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" />
                {rule}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
