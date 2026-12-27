"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { NumberInput } from "@/components/common/input/NumberInput";
import {
  EVENT_DURATION_PRESETS,
} from "@/lib/data/schema/stall/constants/range";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";

interface OperatingScheduleFieldsProps {
  operatingDaysCount: number | null;
  onOperatingDaysCountChange: (value: number | null) => void;
  operatingHoursCount: number | null;
  onOperatingHoursCountChange: (value: number | null) => void;
  is24Hours: boolean;
  onIs24HoursChange: (value: boolean) => void;
  eventDurationDays?: number | null;
  onEventDurationDaysChange?: (value: number | null) => void;
}

export function OperatingScheduleFields({
  operatingDaysCount,
  onOperatingDaysCountChange,
  operatingHoursCount,
  onOperatingHoursCountChange,
  is24Hours,
  onIs24HoursChange,
  eventDurationDays,
  onEventDurationDaysChange,
}: OperatingScheduleFieldsProps) {
  const t = useTranslations("common.search.stall_search.operating_schedule");

  function setCount(
    value: number | undefined,
    max: number,
    onChange: (value: number | null) => void,
  ) {
    onChange(value === undefined ? null : Math.min(max, Math.max(1, value)));
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-muted-foreground">
            {t("days_per_week")}
          </label>
          <NumberInput
            min={1}
            max={7}
            suffix={` ${t("days_suffix")}`}
            decimalScale={0}
            allowNegative={false}
            placeholder={t("any")}
            value={operatingDaysCount ?? ""}
            onValueChange={(value) =>
              setCount(value.floatValue, 7, onOperatingDaysCountChange)
            }
            className="h-9"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-muted-foreground">
            {t("hours_per_day")}
          </label>
          <NumberInput
            min={1}
            max={24}
            suffix={` ${t("hours_suffix")}`}
            decimalScale={0}
            allowNegative={false}
            placeholder={t("any")}
            value={operatingHoursCount ?? ""}
            onValueChange={(value) =>
              setCount(value.floatValue, 24, onOperatingHoursCountChange)
            }
            className="h-9"
          />
        </div>
      </div>

      <label className="flex items-center gap-2 text-xs font-semibold text-foreground">
        <Checkbox
          checked={is24Hours}
          onCheckedChange={(checked) => onIs24HoursChange(checked === true)}
        />
        {t("open_24_hours")}
      </label>

      {onEventDurationDaysChange && (
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-muted-foreground">
            {t("event_duration")}
          </label>
          <div className="flex flex-wrap gap-1.5">
            {EVENT_DURATION_PRESETS.map((days) => (
              <button
                key={days}
                type="button"
                aria-pressed={eventDurationDays === days}
                onClick={() =>
                  onEventDurationDaysChange(
                    eventDurationDays === days ? null : days,
                  )
                }
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-medium",
                  eventDurationDays === days
                    ? "bg-primary text-primary-foreground"
                    : "border border-border bg-secondary/50 text-muted-foreground",
                )}
              >
                {t("days_count", { count: days })}
              </button>
            ))}
          </div>
          <NumberInput
            min={1}
            suffix={` ${t("days_suffix")}`}
            decimalScale={0}
            allowNegative={false}
            placeholder={t("custom_duration")}
            value={
              eventDurationDays !== null &&
              !EVENT_DURATION_PRESETS.includes(
                eventDurationDays as (typeof EVENT_DURATION_PRESETS)[number],
              )
                ? eventDurationDays
                : ""
            }
            onValueChange={(value) =>
              onEventDurationDaysChange(value.floatValue ?? null)
            }
            className="mt-2 h-9"
          />
        </div>
      )}
    </div>
  );
}
