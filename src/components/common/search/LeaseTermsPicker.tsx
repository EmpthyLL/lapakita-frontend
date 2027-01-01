"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import {
  DAY_OF_MONTH_OPTIONS,
  LEASE_MONTHS_OPTIONS,
  MIN_DAYS_BEFORE_EVENT_PRESETS,
  MIN_LEASE_PERIOD_PRESETS,
  START_DATE_PRESETS,
} from "../../../lib/data/schema/stall/constants/range";
import { StallPermanenceType } from "../../../lib/data/schema/stall/constants/types";
import { NumberInput } from "../input/NumberInput";
import { Autocomplete } from "../long/autocomplete";
import { OperatingAvailabilityFields } from "./OperatingAvailabilityFields";

interface LeaseTermsPickerProps {
  permanenceType: StallPermanenceType;
  operatingDays: string[];
  onOperatingDaysChange: (value: string[]) => void;
  openingTime: string;
  onOpeningTimeChange: (value: string) => void;
  closingTime: string;
  onClosingTimeChange: (value: string) => void;
  startDate: string;
  onStartDateChange: (value: string) => void;
  minLeasePeriod: string;
  onMinLeasePeriodChange: (value: string) => void;
  minDaysBeforeEvent: number | null;
  onMinDaysBeforeEventChange: (value: number | null) => void;
}

export function LeaseTermsPicker({
  permanenceType,
  operatingDays,
  onOperatingDaysChange,
  openingTime,
  onOpeningTimeChange,
  closingTime,
  onClosingTimeChange,
  startDate,
  onStartDateChange,
  minLeasePeriod,
  onMinLeasePeriodChange,
  minDaysBeforeEvent,
  onMinDaysBeforeEventChange,
}: LeaseTermsPickerProps) {
  const t = useTranslations("common.search.stall_search.lease_terms_picker");
  const [isCustomPrepDays, setIsCustomPrepDays] = useState(false);

  const schedule = (
    <OperatingAvailabilityFields
      operatingDays={operatingDays}
      onOperatingDaysChange={onOperatingDaysChange}
      openingTime={openingTime}
      onOpeningTimeChange={onOpeningTimeChange}
      closingTime={closingTime}
      onClosingTimeChange={onClosingTimeChange}
    />
  );

  if (permanenceType === "temporary") {
    const currentDaysStr =
      minDaysBeforeEvent !== null ? String(minDaysBeforeEvent) : "";
    const isPresetMatch = MIN_DAYS_BEFORE_EVENT_PRESETS.some(
      (p) => p.value === currentDaysStr,
    );
    const showCustomPrepInput =
      isCustomPrepDays || (Boolean(currentDaysStr) && !isPresetMatch);

    return (
      <div className="space-y-5">
        {schedule}
        <div>
          <p className="mb-2 text-xs font-semibold text-muted-foreground">
            {t("minimum_preparation_days")}
          </p>
          <Autocomplete
            value={showCustomPrepInput ? "custom" : currentDaysStr}
            onSelect={(value) => {
              const next = String(value);
              if (next === "custom") {
                setIsCustomPrepDays(true);
                if (minDaysBeforeEvent === null || isPresetMatch) {
                  onMinDaysBeforeEventChange(null);
                }
              } else if (!next) {
                setIsCustomPrepDays(false);
                onMinDaysBeforeEventChange(null);
              } else {
                setIsCustomPrepDays(false);
                onMinDaysBeforeEventChange(Number(next));
              }
            }}
            options={[
              ...MIN_DAYS_BEFORE_EVENT_PRESETS.map((preset) => ({
                value: preset.value,
                label: preset.label,
              })),
              { value: "custom", label: t("custom") },
            ]}
            placeholder={t("any")}
            mode="solid"
          />
          {showCustomPrepInput && (
            <NumberInput
              id="minimum-days-before-event"
              min={0}
              suffix={` ${t("days_suffix")}`}
              decimalScale={0}
              allowNegative={false}
              placeholder={t("any")}
              value={minDaysBeforeEvent ?? ""}
              onValueChange={(value) =>
                onMinDaysBeforeEventChange(value.floatValue ?? null)
              }
              className="mt-2"
            />
          )}
        </div>
      </div>
    );
  }

  const isCustomStartMode =
    Boolean(startDate) &&
    !START_DATE_PRESETS.some((p) => String(p.value) === startDate);
  const isCustomLeaseMode =
    Boolean(minLeasePeriod) &&
    !MIN_LEASE_PERIOD_PRESETS.some((p) => p.value === minLeasePeriod);

  return (
    <div className="space-y-5">
      {permanenceType === "semi-permanent" && schedule}
      <div>
        <p className="mb-2 text-xs font-semibold text-muted-foreground">
          {t("desired_start_date")}
        </p>
        <Autocomplete
          value={isCustomStartMode ? "custom" : startDate}
          onSelect={(value) => {
            const next = String(value);
            if (next === "custom") {
              onStartDateChange("1");
            } else {
              onStartDateChange(next);
            }
          }}
          options={[
            ...START_DATE_PRESETS.map((preset) => ({
              value: String(preset.value),
              label: preset.label,
            })),
            { value: "custom", label: t("custom_day") },
          ]}
          placeholder={t("any_start_date")}
          mode="solid"
        />
        {isCustomStartMode && (
          <Autocomplete
            value={startDate}
            onSelect={(value) => onStartDateChange(String(value))}
            options={DAY_OF_MONTH_OPTIONS.map((day) => ({
              value: String(day.value),
              label: day.label,
            }))}
            placeholder={t("pick_day")}
            mode="solid"
            className="mt-2"
          />
        )}
      </div>

      <div>
        <p className="mb-2 text-xs font-semibold text-muted-foreground">
          {t("minimum_lease_period")}
        </p>
        <Autocomplete
          value={isCustomLeaseMode ? "custom" : minLeasePeriod}
          onSelect={(value) => {
            const next = String(value);
            if (next === "custom") {
              onMinLeasePeriodChange("1");
            } else {
              onMinLeasePeriodChange(next);
            }
          }}
          options={[
            ...MIN_LEASE_PERIOD_PRESETS.map((preset) => ({
              value: preset.value,
              label: preset.label,
            })),
            { value: "custom", label: t("custom") },
          ]}
          placeholder={t("any_lease_period")}
          mode="solid"
        />
        {isCustomLeaseMode && (
          <Autocomplete
            value={minLeasePeriod}
            onSelect={(value) => onMinLeasePeriodChange(String(value))}
            options={LEASE_MONTHS_OPTIONS.map((month) => ({
              value: String(month.value),
              label: month.label,
            }))}
            placeholder={t("pick_months")}
            mode="solid"
            className="mt-2"
          />
        )}
      </div>
    </div>
  );
}
