"use client";

import { NumberInput } from "@/components/common/input/NumberInput";
import { EVENT_DURATION_PRESETS } from "@/lib/data/schema/stall/constants/range";
import { cn } from "@/lib/utils";
import { CalendarClock, Timer } from "lucide-react";
import { useState } from "react";
import { OperatingScheduleFields } from "./OperatingScheduleFields";

interface TemporarySpaceFieldsProps {
  operatingDaysCount: number | null;
  onOperatingDaysCountChange: (value: number | null) => void;
  operatingHoursCount: number | null;
  onOperatingHoursCountChange: (value: number | null) => void;
  is24Hours: boolean;
  onIs24HoursChange: (value: boolean) => void;
  eventDurationDays: number | null;
  onEventDurationDaysChange: (value: number | null) => void;
}

export function TemporarySpaceFields({
  eventDurationDays,
  onEventDurationDaysChange,
  ...schedule
}: TemporarySpaceFieldsProps) {
  const isCustomDuration =
    eventDurationDays !== null &&
    !EVENT_DURATION_PRESETS.includes(
      eventDurationDays as (typeof EVENT_DURATION_PRESETS)[number],
    );
  const [durationMode, setDurationMode] = useState<"any" | "preset" | "custom">(
    eventDurationDays === null ? "any" : isCustomDuration ? "custom" : "preset",
  );

  return (
    <div className="flex flex-col gap-5">
      <p className="flex items-start gap-1.5 rounded-lg bg-primary/10 px-2.5 py-2 text-[11px] font-medium text-primary">
        <CalendarClock className="mt-0.5 h-3 w-3 shrink-0" />
        Pop-up spots are schedule-bound. Filter by how long the spot runs and
        its daily schedule.
      </p>

      <div>
        <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
          <Timer className="h-3.5 w-3.5" />
          Event / Booth Duration
        </p>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setDurationMode("any");
              onEventDurationDaysChange(null);
            }}
            className={cn(
              "rounded-full px-3 py-1 text-xs font-medium transition-colors",
              durationMode === "any" && eventDurationDays === null
                ? "bg-primary text-primary-foreground"
                : "border border-border bg-secondary/50 text-muted-foreground hover:border-primary/40 hover:text-foreground",
            )}
          >
            Any
          </button>
          {EVENT_DURATION_PRESETS.map((days) => (
            <button
              key={days}
              type="button"
              onClick={() => {
                setDurationMode("preset");
                onEventDurationDaysChange(days);
              }}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                durationMode === "preset" && eventDurationDays === days
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-secondary/50 text-muted-foreground hover:border-primary/40 hover:text-foreground",
              )}
            >
              {days} day{days > 1 ? "s" : ""}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setDurationMode("custom")}
            className={cn(
              "rounded-full px-3 py-1 text-xs font-medium transition-colors",
              durationMode === "custom"
                ? "bg-primary text-primary-foreground"
                : "border border-border bg-secondary/50 text-muted-foreground hover:border-primary/40 hover:text-foreground",
            )}
          >
            Custom
          </button>
        </div>
        {durationMode === "custom" && (
          <>
            <NumberInput
              suffix=" days"
              decimalScale={0}
              allowNegative={false}
              placeholder="e.g. 45"
              value={isCustomDuration ? (eventDurationDays ?? "") : ""}
              onValueChange={(v) =>
                onEventDurationDaysChange(v.floatValue ?? null)
              }
              className="mt-2 h-9 py-2 text-sm"
            />
            {typeof eventDurationDays === "number" &&
              eventDurationDays > 30 && (
                <p className="mt-1.5 text-[11px] text-muted-foreground">
                  {Math.round((eventDurationDays / 30) * 10) / 10} month
                  {eventDurationDays > 60 ? "s" : ""} — long-running booths like
                  this are usually priced monthly rather than per day.
                </p>
              )}
          </>
        )}
      </div>

      <OperatingScheduleFields permanenceType="temporary" {...schedule} />
    </div>
  );
}
