import { Badge } from "@/components/ui/badge";
import type { TemporaryStallDetail } from "@/lib/data/schema/stall/get_stall_detail";
import { format, isValid } from "date-fns";
import { CalendarClock, CalendarDays, Timer, Users } from "lucide-react";

function formatDate(value: string) {
  const date = new Date(value);
  return isValid(date) ? format(date, "d MMM yyyy") : "—";
}

function Detail({
  icon: Icon,
  label,
  value,
  note,
}: {
  icon: typeof CalendarDays;
  label: string;
  value: string;
  note?: string;
}) {
  return (
    <div className="flex min-w-0 items-start gap-2.5 rounded-xl bg-background/70 p-3">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
      <div className="min-w-0">
        <p className="text-xs font-semibold text-foreground">{label}</p>
        <p className="mt-1 text-sm font-medium text-foreground">{value}</p>
        {note && (
          <p className="mt-0.5 text-xs text-muted-foreground">{note}</p>
        )}
      </div>
    </div>
  );
}

export function StallEventMeta({
  eventMeta,
}: {
  eventMeta: TemporaryStallDetail["eventMeta"];
}) {
  const start = formatDate(eventMeta.eventStartDate);
  const end = formatDate(eventMeta.eventEndDate);
  const deadline = eventMeta.registrationDeadline
    ? formatDate(eventMeta.registrationDeadline)
    : `${eventMeta.registrationDeadlineDaysBefore} days before event`;
  const slotsLeft = eventMeta.availableSlots;
  const isFillingUp =
    eventMeta.totalSlots > 0 && slotsLeft <= eventMeta.totalSlots * 0.3;

  return (
    <section className="rounded-2xl border border-primary/20 bg-primary/5 p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-base font-bold text-foreground">
            {eventMeta.eventName || "Event details"}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {start} – {end}
          </p>
        </div>
        <Badge
          variant={isFillingUp ? "destructive" : "success"}
          className="h-auto shrink-0 gap-1.5 px-2.5 py-1 text-xs"
        >
          <Users className="h-3.5 w-3.5" />
          {slotsLeft} slot{slotsLeft === 1 ? "" : "s"} left
        </Badge>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        <Detail
          icon={Timer}
          label="Duration"
          value={`${eventMeta.durationDays} day${eventMeta.durationDays === 1 ? "" : "s"}`}
        />
        <Detail
          icon={CalendarDays}
          label="Before event starts"
          value={
            eventMeta.daysUntilEventStart > 0
              ? `${eventMeta.daysUntilEventStart} days`
              : "Event started"
          }
        />
        <Detail
          icon={CalendarClock}
          label="Registration deadline"
          value={deadline}
          note={`H-${eventMeta.registrationDeadlineDaysBefore} before event`}
        />
      </div>
    </section>
  );
}
