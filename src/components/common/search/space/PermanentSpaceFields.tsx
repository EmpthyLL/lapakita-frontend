"use client";

import { Building2 } from "lucide-react";
import {
  FLOOR_COUNT_RANGE,
  STALL_SIZE_RANGE,
} from "../../../../lib/data/schema/stall/constants/range";
import { RangeInput } from "../../input/RangeInput";
import { useTranslations } from "next-intl";

interface PermanentSpaceFieldsProps {
  floorCount: [number, number];
  onFloorCountChange: (value: [number, number]) => void;
  stallSize: [number, number];
  onStallSizeChange: (value: [number, number]) => void;
}

export function PermanentSpaceFields({
  floorCount,
  onFloorCountChange,
  stallSize,
  onStallSizeChange,
}: PermanentSpaceFieldsProps) {
  const t = useTranslations("common.search.stall_search.space_fields");

  return (
    <div className="flex flex-col gap-5">
      <p className="flex items-start gap-1.5 rounded-lg bg-primary/10 px-2.5 py-2 text-[11px] font-medium text-primary">
        <Building2 className="mt-0.5 h-3 w-3 shrink-0" />
        {t("permanent_note")}
      </p>

      <RangeInput
        label={t("floor_count")}
        min={FLOOR_COUNT_RANGE.min}
        max={FLOOR_COUNT_RANGE.max}
        step={FLOOR_COUNT_RANGE.step}
        value={floorCount}
        onChange={onFloorCountChange}
        formatValue={(n) => t("floors", { count: n })}
        suffix={` ${t("floor_suffix")}`}
      />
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
    </div>
  );
}
