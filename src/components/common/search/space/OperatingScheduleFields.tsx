"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { NumberInput } from "@/components/common/input/NumberInput";
import { TimePicker } from "@/components/common/input/TimePicker";
import {
  EVENT_DURATION_PRESETS,
  OPERATING_DAYS_PRESETS,
  OPERATING_HOURS_PRESETS,
} from "@/lib/data/schema/stall/constants/range";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
import { useState } from "react";

const DAYS_OF_WEEK = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
] as const;

interface OperatingScheduleFieldsProps {
  operatingDays: string[];
  onOperatingDaysChange: (value: string[]) => void;
  operatingDaysCount: number | null;
  onOperatingDaysCountChange: (value: number | null) => void;
  operatingHoursCount: number | null;
  onOperatingHoursCountChange: (value: number | null) => void;
  openingTime: string;
  onOpeningTimeChange: (value: string) => void;
  closingTime: string;
  onClosingTimeChange: (value: string) => void;
  is24Hours: boolean;
  onIs24HoursChange: (value: boolean) => void;
  eventDurationDays?: number | null;
  onEventDurationDaysChange?: (value: number | null) => void;
}

export function OperatingScheduleFields({
  operatingDays,
  onOperatingDaysChange,
  operatingDaysCount,
  onOperatingDaysCountChange,
  operatingHoursCount,
  onOperatingHoursCountChange,
  openingTime,
  onOpeningTimeChange,
  closingTime,
  onClosingTimeChange,
  is24Hours,
  onIs24HoursChange,
  eventDurationDays,
  onEventDurationDaysChange,
}: OperatingScheduleFieldsProps) {
  const t = useTranslations(
    "common.search.stall_search.operating_schedule",
  );
  const [customDaysOpen, setCustomDaysOpen] = useState(false);
  const activePreset = OPERATING_DAYS_PRESETS.find(
    (preset) =>
      preset.days.length === operatingDays.length &&
      preset.days.every((day) => operatingDays.includes(day)),
  );
  const isCustomDays =
    customDaysOpen || (operatingDays.length > 0 && !activePreset);

  function setCount(
    value: number | undefined,
    max: number,
    onChange: (value: number | null) => void,
  ) {
    if (value === undefined) {
      onChange(null);
      return;
    }

    onChange(Math.min(max, Math.max(1, value)));
  }

  function toggleDay(day: string) {
    onOperatingDaysChange(
      operatingDays.includes(day)
        ? operatingDays.filter((selected) => selected !== day)
        : [...operatingDays, day],
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <p className="mb-2 text-xs font-semibold text-muted-foreground">
          {t("operating_days")}
        </p>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setCustomDaysOpen(false);
              onOperatingDaysChange([]);
            }}
            className={cn(
              "rounded-full px-3 py-1 text-xs font-medium",
              operatingDays.length === 0
                ? "bg-primary text-primary-foreground"
                : "border border-border bg-secondary/50 text-muted-foreground",
            )}
          >
            {t("any")}
          </button>
          {OPERATING_DAYS_PRESETS.map((preset) => (
            <button
              key={preset.value}
              type="button"
              onClick={() => {
                setCustomDaysOpen(false);
                onOperatingDaysChange([...preset.days]);
              }}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium",
                activePreset?.value === preset.value
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-secondary/50 text-muted-foreground",
              )}
            >
              {t(`presets.${preset.value}`)}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setCustomDaysOpen((open) => !open);
              if (!isCustomDays) onOperatingDaysChange([]);
            }}
            className={cn(
              "rounded-full px-3 py-1 text-xs font-medium",
              isCustomDays
                ? "bg-primary text-primary-foreground"
                : "border border-border bg-secondary/50 text-muted-foreground",
            )}
          >
            {t("custom")}
          </button>
        </div>
        {isCustomDays && (
          <div className="mt-2 flex flex-wrap gap-2">
            {DAYS_OF_WEEK.map((day) => (
              <button
                key={day}
                type="button"
                aria-pressed={operatingDays.includes(day)}
                onClick={() => toggleDay(day)}
                className={cn(
                  "rounded-lg border px-2.5 py-1.5 text-xs font-medium",
                  operatingDays.includes(day)
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border text-muted-foreground",
                )}
              >
                {t(`days.${day}`)}
              </button>
            ))}
          </div>
        )}
      </div>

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

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-muted-foreground">
            {t("opening_time")}
          </label>
          <TimePicker
            value={openingTime}
            onChange={onOpeningTimeChange}
            maxTime={closingTime || undefined}
            placeholder={t("any")}
            disabled={is24Hours}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-muted-foreground">
            {t("closing_time")}
          </label>
          <TimePicker
            value={closingTime}
            onChange={onClosingTimeChange}
            minTime={openingTime || undefined}
            placeholder={t("any")}
            disabled={is24Hours}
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

      <div>
        <p className="mb-2 text-xs font-semibold text-muted-foreground">
          {t("common_hours")}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {OPERATING_HOURS_PRESETS.map((preset) => {
            const active =
              openingTime === preset.openingTime &&
              closingTime === preset.closingTime &&
              !is24Hours;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  onIs24HoursChange(false);
                  onOpeningTimeChange(preset.openingTime);
                  onClosingTimeChange(preset.closingTime);
                }}
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-medium",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "border border-border bg-secondary/50 text-muted-foreground",
                )}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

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
