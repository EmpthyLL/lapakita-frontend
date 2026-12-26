"use client";

import {
  DAY_OF_MONTH_OPTIONS,
  LEASE_MONTHS_OPTIONS,
  MIN_LEASE_PERIOD_PRESETS,
  START_DATE_PRESETS,
} from "../../../lib/data/schema/stall/constants/range";
import { StallPermanenceType } from "../../../lib/data/schema/stall/constants/types";
import { Autocomplete } from "../long/autocomplete";
import { useTranslations } from "next-intl";

interface LeaseTermsPickerProps {
  permanenceType: StallPermanenceType;
  startDate: string;
  onStartDateChange: (value: string) => void;
  minLeasePeriod: string;
  onMinLeasePeriodChange: (value: string) => void;
}

export function LeaseTermsPicker({
  permanenceType,
  startDate,
  onStartDateChange,
  minLeasePeriod,
  onMinLeasePeriodChange,
}: LeaseTermsPickerProps) {
  const t = useTranslations("common.search.stall_search.lease_terms_picker");
  const isCustomStartMode =
    Boolean(startDate) &&
    !START_DATE_PRESETS.some((p) => String(p.value) === startDate);
  const isCustomLeaseMode =
    Boolean(minLeasePeriod) &&
    !MIN_LEASE_PERIOD_PRESETS.some((p) => p.value === minLeasePeriod);

  if (permanenceType === "temporary") return null;

  return (
    <div className="space-y-5">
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
