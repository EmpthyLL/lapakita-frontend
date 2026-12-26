"use client";

import { Building2 } from "lucide-react";
import {
  STALL_SIZE_RANGE,
} from "../../../../lib/data/schema/stall/constants/range";
import { RangeInput } from "../../input/RangeInput";
import { OperatingScheduleFields } from "./OperatingScheduleFields";
import { useTranslations } from "next-intl";

interface SemiPermanentSpaceFieldsProps {
  stallSize: [number, number];
  onStallSizeChange: (value: [number, number]) => void;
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
}

export function SemiPermanentSpaceFields({
  stallSize,
  onStallSizeChange,
  ...schedule
}: SemiPermanentSpaceFieldsProps) {
  const t = useTranslations("common.search.stall_search.space_fields");

  return (
    <div className="flex flex-col gap-5">
      <p className="flex items-start gap-1.5 rounded-lg bg-primary/10 px-2.5 py-2 text-[11px] font-medium text-primary">
        <Building2 className="mt-0.5 h-3 w-3 shrink-0" />
        {t("semi_permanent_note")}
      </p>
      <RangeInput
        label={t("stall_size")}
        min={STALL_SIZE_RANGE.min}
        max={STALL_SIZE_RANGE.max}
        step={STALL_SIZE_RANGE.step}
        value={stallSize}
        onChange={onStallSizeChange}
        formatValue={(n) => `${n} m²`}
        suffix=" m²"
      />
      <OperatingScheduleFields {...schedule} />
    </div>
  );
}
