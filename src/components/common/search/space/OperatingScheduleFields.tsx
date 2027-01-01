"use client";

import { NumberInput } from "@/components/common/input/NumberInput";
import { Checkbox } from "@/components/ui/checkbox";
import {
  OPERATING_DAYS_COUNT_PRESETS,
  SEMI_PERMANENT_OPERATING_HOURS_PRESETS,
  TEMPORARY_OPERATING_HOURS_PRESETS,
} from "@/lib/data/schema/stall/constants/range";
import { StallPermanenceType } from "@/lib/data/schema/stall/constants/types";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
import { useState } from "react";

interface OperatingScheduleFieldsProps {
  permanenceType: StallPermanenceType;
  operatingDaysCount: number | null;
  onOperatingDaysCountChange: (value: number | null) => void;
  operatingHoursCount: number | null;
  onOperatingHoursCountChange: (value: number | null) => void;
  is24Hours: boolean;
  onIs24HoursChange: (value: boolean) => void;
}

export function OperatingScheduleFields({
  permanenceType,
  operatingDaysCount,
  onOperatingDaysCountChange,
  operatingHoursCount,
  onOperatingHoursCountChange,
  is24Hours,
  onIs24HoursChange,
}: OperatingScheduleFieldsProps) {
  const t = useTranslations("common.search.stall_search.operating_schedule");

  const hourPresets =
    permanenceType === "temporary"
      ? TEMPORARY_OPERATING_HOURS_PRESETS
      : SEMI_PERMANENT_OPERATING_HOURS_PRESETS;

  const isCustomDays =
    operatingDaysCount !== null &&
    !OPERATING_DAYS_COUNT_PRESETS.includes(
      operatingDaysCount as (typeof OPERATING_DAYS_COUNT_PRESETS)[number],
    );
  const [daysMode, setDaysMode] = useState<"any" | "preset" | "custom">(
    operatingDaysCount === null ? "any" : isCustomDays ? "custom" : "preset",
  );

  const isCustomHours =
    operatingHoursCount !== null &&
    !(hourPresets as readonly number[]).includes(operatingHoursCount);
  const [hoursMode, setHoursMode] = useState<"any" | "preset" | "custom">(
    operatingHoursCount === null ? "any" : isCustomHours ? "custom" : "preset",
  );

  return (
    <div className="space-y-4">
      {/* Days per week */}
      <div>
        <p className="mb-1.5 text-xs font-semibold text-muted-foreground">
          {t("days_per_week")}
        </p>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setDaysMode("any");
              onOperatingDaysCountChange(null);
            }}
            className={cn(
              "rounded-full px-3 py-1 text-xs font-medium transition-colors",
              daysMode === "any" && operatingDaysCount === null
                ? "bg-primary text-primary-foreground"
                : "border border-border bg-secondary/50 text-muted-foreground hover:border-primary/40 hover:text-foreground",
            )}
          >
            {t("any")}
          </button>
          {OPERATING_DAYS_COUNT_PRESETS.map((days) => (
            <button
              key={days}
              type="button"
              onClick={() => {
                setDaysMode("preset");
                onOperatingDaysCountChange(days);
              }}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                daysMode === "preset" && operatingDaysCount === days
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-secondary/50 text-muted-foreground hover:border-primary/40 hover:text-foreground",
              )}
            >
              {days} {t("days_suffix")}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setDaysMode("custom")}
            className={cn(
              "rounded-full px-3 py-1 text-xs font-medium transition-colors",
              daysMode === "custom"
                ? "bg-primary text-primary-foreground"
                : "border border-border bg-secondary/50 text-muted-foreground hover:border-primary/40 hover:text-foreground",
            )}
          >
            Custom
          </button>
        </div>
        {daysMode === "custom" && (
          <NumberInput
            min={1}
            max={7}
            suffix={` ${t("days_suffix")}`}
            decimalScale={0}
            allowNegative={false}
            placeholder="e.g. 4"
            value={isCustomDays ? (operatingDaysCount ?? "") : ""}
            onValueChange={(value) =>
              onOperatingDaysCountChange(
                value.floatValue === undefined
                  ? null
                  : Math.min(7, Math.max(1, value.floatValue)),
              )
            }
            className="mt-2 h-9"
          />
        )}
      </div>

      {/* Hours per day */}
      <div>
        <p className="mb-1.5 text-xs font-semibold text-muted-foreground">
          {t("hours_per_day")}
        </p>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setHoursMode("any");
              onOperatingHoursCountChange(null);
            }}
            className={cn(
              "rounded-full px-3 py-1 text-xs font-medium transition-colors",
              hoursMode === "any" && operatingHoursCount === null
                ? "bg-primary text-primary-foreground"
                : "border border-border bg-secondary/50 text-muted-foreground hover:border-primary/40 hover:text-foreground",
            )}
          >
            {t("any")}
          </button>
          {hourPresets.map((hours) => (
            <button
              key={hours}
              type="button"
              onClick={() => {
                setHoursMode("preset");
                onOperatingHoursCountChange(hours);
              }}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                hoursMode === "preset" && operatingHoursCount === hours
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-secondary/50 text-muted-foreground hover:border-primary/40 hover:text-foreground",
              )}
            >
              {hours} {t("hours_suffix")}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setHoursMode("custom")}
            className={cn(
              "rounded-full px-3 py-1 text-xs font-medium transition-colors",
              hoursMode === "custom"
                ? "bg-primary text-primary-foreground"
                : "border border-border bg-secondary/50 text-muted-foreground hover:border-primary/40 hover:text-foreground",
            )}
          >
            Custom
          </button>
        </div>
        {hoursMode === "custom" && (
          <NumberInput
            min={1}
            max={24}
            suffix={` ${t("hours_suffix")}`}
            decimalScale={0}
            allowNegative={false}
            placeholder="e.g. 9"
            value={isCustomHours ? (operatingHoursCount ?? "") : ""}
            onValueChange={(value) =>
              onOperatingHoursCountChange(
                value.floatValue === undefined
                  ? null
                  : Math.min(24, Math.max(1, value.floatValue)),
              )
            }
            className="mt-2 h-9"
          />
        )}
      </div>

      {permanenceType !== "temporary" && (
        <label className="flex items-center gap-2 text-xs font-semibold text-foreground">
          <Checkbox
            checked={is24Hours}
            onCheckedChange={(checked) => onIs24HoursChange(checked === true)}
          />
          {t("open_24_hours")}
        </label>
      )}
    </div>
  );
}
