"use client";

import {
  getAllowedPlacements,
  STALL_PLACEMENT_OPTIONS,
} from "../../../../lib/data/schema/stall/constants/permanance";
import {
  StallPermanenceType,
  StallPlacement,
  StallPropertyTypeValue,
} from "../../../../lib/data/schema/stall/constants/types";
import { SegmentedToggle } from "../../input/SegmentedToggle";
import { PermanentSpaceFields } from "./PermanentSpaceFields";
import { SemiPermanentSpaceFields } from "./SemiPermanentSpaceFields";
import { TemporarySpaceFields } from "./TemporarySpaceFields";
import { useTranslations } from "next-intl";

const SHORT_LABEL: Record<StallPlacement, string> = {
  indoor: "Indoor",
  "semi-outdoor": "Semi-Outdoor",
  outdoor: "Outdoor",
};

interface StallSpaceFilterProps {
  permanenceType: StallPermanenceType;
  selectedPropertyTypes: StallPropertyTypeValue[];

  // General placement (Indoor / Semi-Outdoor / Outdoor)
  placement: StallPlacement | "";
  onPlacementChange: (value: StallPlacement | "") => void;

  // Permanent-only
  floorCount: [number, number];
  onFloorCountChange: (value: [number, number]) => void;
  stallSize: [number, number];
  onStallSizeChange: (value: [number, number]) => void;

  // Semi-permanent and temporary schedules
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

  eventDurationDays: number | null;
  onEventDurationDaysChange: (value: number | null) => void;
}

export function StallSpaceFilter(props: StallSpaceFilterProps) {
  const t = useTranslations("common.search.stall_search.space_fields");
  const allowedPlacements = getAllowedPlacements(
    props.selectedPropertyTypes,
    props.permanenceType,
  );

  const placementOptions = STALL_PLACEMENT_OPTIONS.filter((opt) =>
    allowedPlacements.includes(opt.value),
  ).map((opt) => ({
    value: opt.value,
    label: opt.label,
    shortLabel: SHORT_LABEL[opt.value],
  }));

  return (
    <div className="flex flex-col gap-5">
      {/* Placement dipindah keluar dari file-file spesifik permanence, menjadi komponen global di atas */}
      {placementOptions.length > 0 && (
        <div>
          <p className="mb-2 text-xs font-semibold text-muted-foreground">
            {t("stall_placement")}
          </p>
          <SegmentedToggle
            value={props.placement}
            onChange={props.onPlacementChange}
            options={placementOptions}
          />
        </div>
      )}

      {/* Render komponen spesifik permanence di bawahnya */}
      {props.permanenceType === "semi-permanent" ? (
        <SemiPermanentSpaceFields
          stallSize={props.stallSize}
          onStallSizeChange={props.onStallSizeChange}
          operatingDays={props.operatingDays}
          onOperatingDaysChange={props.onOperatingDaysChange}
          operatingDaysCount={props.operatingDaysCount}
          onOperatingDaysCountChange={props.onOperatingDaysCountChange}
          operatingHoursCount={props.operatingHoursCount}
          onOperatingHoursCountChange={props.onOperatingHoursCountChange}
          openingTime={props.openingTime}
          onOpeningTimeChange={props.onOpeningTimeChange}
          closingTime={props.closingTime}
          onClosingTimeChange={props.onClosingTimeChange}
          is24Hours={props.is24Hours}
          onIs24HoursChange={props.onIs24HoursChange}
        />
      ) : props.permanenceType === "temporary" ? (
        <TemporarySpaceFields
          operatingDays={props.operatingDays}
          onOperatingDaysChange={props.onOperatingDaysChange}
          operatingDaysCount={props.operatingDaysCount}
          onOperatingDaysCountChange={props.onOperatingDaysCountChange}
          operatingHoursCount={props.operatingHoursCount}
          onOperatingHoursCountChange={props.onOperatingHoursCountChange}
          openingTime={props.openingTime}
          onOpeningTimeChange={props.onOpeningTimeChange}
          closingTime={props.closingTime}
          onClosingTimeChange={props.onClosingTimeChange}
          is24Hours={props.is24Hours}
          onIs24HoursChange={props.onIs24HoursChange}
          eventDurationDays={props.eventDurationDays}
          onEventDurationDaysChange={props.onEventDurationDaysChange}
        />
      ) : (
        <PermanentSpaceFields
          floorCount={props.floorCount}
          onFloorCountChange={props.onFloorCountChange}
          stallSize={props.stallSize}
          onStallSizeChange={props.onStallSizeChange}
        />
      )}
    </div>
  );
}
