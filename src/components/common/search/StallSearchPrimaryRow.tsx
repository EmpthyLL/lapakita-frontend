"use client";

import { Button } from "@/components/ui/button";
import { getBusinessTypePresets } from "@/lib/data/api/business_type";
import {
  BusinessTypeWithPresetsResponse,
  GetBusinessTypePresetsQuery,
} from "@/lib/data/schema/master/business_type";
import { cn } from "@/lib/utils";
import { Search, SlidersHorizontal } from "lucide-react";
import { useTranslations } from "next-intl";
import { StallPermanenceType } from "../../../lib/data/schema/stall/constants/types";
import { Autocomplete } from "../long/autocomplete";
import { LocationAutocomplete } from "../long/location-autocomplete";
import { StallPermanenceTabs } from "./StallPermanenceTabs";

interface StallSearchPrimaryRowProps {
  isFull: boolean;
  location: string;
  onLocationChange: (value: string) => void;
  businessType: string;
  onBusinessTypeChange: (
    value: string,
    selectedType?: BusinessTypeWithPresetsResponse,
  ) => void;
  hasBusinessTypePreset: boolean;
  onApplyBusinessPreset: () => void;
  permanenceType: StallPermanenceType;
  onPermanenceChange: (value: StallPermanenceType) => void;
  onSearch: () => void;
}

export function StallSearchPrimaryRow({
  isFull,
  location,
  onLocationChange,
  businessType,
  onBusinessTypeChange,
  hasBusinessTypePreset,
  onApplyBusinessPreset,
  permanenceType,
  onPermanenceChange,
  onSearch,
}: StallSearchPrimaryRowProps) {
  const t = useTranslations("common.search");

  return (
    <div className="flex flex-col gap-3">
      <div className={cn("flex flex-col gap-3", "lg:flex-row")}>
        <LocationAutocomplete
          value={location}
          onChange={onLocationChange}
          className="min-w-0 flex-1"
        />

        <Autocomplete<
          BusinessTypeWithPresetsResponse,
          GetBusinessTypePresetsQuery
        >
          value={businessType}
          onSelect={(v, option) => onBusinessTypeChange(String(v), option)}
          asyncConfig={{
            queryFn: getBusinessTypePresets,
            queryKey: ["business-type-presets", permanenceType],
            searchKey: "search",
          }}
          valueKey="id"
          labelKey="label"
          groupKey="group_name"
          placeholder={t("business_type_placeholder")}
          mode="solid"
          className="lg:w-70 lg:shrink-0"
        />

        <Button
          onClick={onSearch}
          className="flex h-12 w-full shrink-0 items-center justify-center gap-2 px-6 lg:w-auto"
        >
          <Search className="h-4 w-4" />
          <span>{isFull ? t("search_stalls") : t("search_button")}</span>
        </Button>
      </div>

      {hasBusinessTypePreset && businessType && (
        <button
          type="button"
          onClick={onApplyBusinessPreset}
          className="flex w-fit items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          {t("apply_business_preset")}
        </button>
      )}

      {!isFull && (
        <div className="pt-1">
          <StallPermanenceTabs
            value={permanenceType}
            onChange={onPermanenceChange}
            mode="compact"
          />
        </div>
      )}
    </div>
  );
}
