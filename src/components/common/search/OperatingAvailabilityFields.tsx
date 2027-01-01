"use client";

import { TimePicker } from "@/components/common/input/TimePicker";
import {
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

interface OperatingAvailabilityFieldsProps {
  operatingDays: string[];
  onOperatingDaysChange: (value: string[]) => void;
  openingTime: string;
  onOpeningTimeChange: (value: string) => void;
  closingTime: string;
  onClosingTimeChange: (value: string) => void;
}

export function OperatingAvailabilityFields({
  operatingDays,
  onOperatingDaysChange,
  openingTime,
  onOpeningTimeChange,
  closingTime,
  onClosingTimeChange,
}: OperatingAvailabilityFieldsProps) {
  const t = useTranslations("common.search.stall_search.operating_schedule");
  const [customDaysOpen, setCustomDaysOpen] = useState(false);
  const activePreset = OPERATING_DAYS_PRESETS.find(
    (preset) =>
      preset.days.length === operatingDays.length &&
      preset.days.every((day) => operatingDays.includes(day)),
  );
  const isCustomDays =
    customDaysOpen || (operatingDays.length > 0 && !activePreset);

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
          {t("required_days")}
        </p>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            aria-pressed={!isCustomDays && operatingDays.length === 0}
            onClick={() => {
              setCustomDaysOpen(false);
              onOperatingDaysChange([]);
            }}
            className={cn(
              "rounded-full px-3 py-1 text-xs font-medium",
              !isCustomDays && operatingDays.length === 0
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
              aria-pressed={activePreset?.value === preset.value}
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
            aria-pressed={isCustomDays}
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

      <div>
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
            />
          </div>
        </div>
        <p className="mt-2 text-xs font-semibold text-muted-foreground">
          {t("required_hours")}
        </p>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {OPERATING_HOURS_PRESETS.map((preset) => {
            const active =
              openingTime === preset.openingTime &&
              closingTime === preset.closingTime;

            return (
              <button
                key={preset.label}
                type="button"
                aria-pressed={active}
                onClick={() => {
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
    </div>
  );
}
