/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useInfiniteSearch } from "@/hooks/use-infinite-search";
import { useParallaxSidebarOffset } from "@/hooks/use-parallax-sidebar-offset";
import { getBusinessTypePresets } from "@/lib/data/api/business_type";
import {
  BusinessTypeWithPresetsResponse,
  GetBusinessTypePresetsQuery,
} from "@/lib/data/schema/master/business_type";
import type { StallSearchSchemaType } from "@/lib/data/schema/stall/get_stall";
import { cn } from "@/lib/utils";
import { ChevronDown, RotateCcw, SlidersHorizontal, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { ReactNode, useEffect, useRef, useState } from "react";
import { useStallSearchQuery } from "../../../hooks/use-stall-search-query";
import {
  getAllowedPlacements,
  STALL_PERMANENCE_TABS,
} from "../../../lib/data/schema/stall/constants/permanance";
import {
  DEPOSIT_RANGE,
  FLOOR_COUNT_RANGE,
  GENERAL_RENT_RANGE,
  getRentRangeConfig,
  STALL_SIZE_RANGE,
} from "../../../lib/data/schema/stall/constants/range";
import { StallPermanenceType } from "../../../lib/data/schema/stall/constants/types";
import { FacilityPicker } from "./FacilityPicker";
import { LandmarkRadiusPicker } from "./LandmarkRadiusPicker";
import { LeaseTermsPicker } from "./LeaseTermsPicker";
import { PropertyTypePicker } from "./PropertyTypePicker";
import { StallSearchFooter } from "./SearchFooter";
import { StallSpaceFilter } from "./space";
import { StallPermanenceTabs } from "./StallPermanenceTabs";
import { StallSearchBudgetFilters } from "./StallSearchBudgetFilters";
import { StallSearchPrimaryRow } from "./StallSearchPrimaryRow";

export interface StallSearchProps {
  mode?: "hero" | "full";
  children?: ReactNode;
}

function FilterAccordionSection({
  title,
  children,
  defaultOpen = true,
  activeCount = 0,
  onApply,
}: {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
  activeCount?: number;
  onApply?: () => void;
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-border/80 last:border-b-0">
      <div className="flex w-full items-center justify-between py-3.5 text-left">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="flex flex-1 items-center gap-2 outline-none transition-colors hover:text-primary"
        >
          <span className="text-xs font-bold uppercase tracking-wider text-foreground">
            {title}
          </span>
          {activeCount > 0 && (
            <Badge
              variant="secondary"
              className="h-4 rounded-full bg-primary/10 px-1.5 text-[10px] font-bold text-primary"
            >
              {activeCount}
            </Badge>
          )}
        </button>

        <div className="flex items-center gap-2">
          {onApply && (
            <button
              type="button"
              onClick={onApply}
              className="text-xs font-semibold text-primary hover:underline"
            >
              Apply
            </button>
          )}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="outline-none"
          >
            <ChevronDown
              className={cn(
                "shrink-0 text-muted-foreground transition-all duration-150",
                "h-6 w-6 stroke-[2.5]",
                isOpen && "rotate-180",
                "opacity-20",
              )}
            />
          </button>
        </div>
      </div>

      <div
        className={cn(
          "grid min-h-0 transition-all duration-200 ease-in-out",
          isOpen
            ? "grid-rows-[1fr] pb-3 opacity-100"
            : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="min-h-0 space-y-3 overflow-hidden p-1">{children}</div>
      </div>
    </div>
  );
}

export default function StallSearch({
  mode = "full",
  children,
}: StallSearchProps) {
  const t = useTranslations("common.search.stall_search");
  const isFull = mode === "full";

  const {
    params,
    setParamValues,
    commitPrimarySearch,
    commitPermanenceChange,
    commitPresetSearch,
    budgetApplied,
    clearBudgetApplied,
    clearSearchParams,
    commitLandmarksSearch,
    commitSpaceDetailsSearch,
    commitPropertyTypeSearch,
    commitBudgetSearch,
    commitLeaseTermsSearch,
    commitFacilitiesSearch,
  } = useStallSearchQuery();

  const [selectedTypeObj, setSelectedTypeObj] =
    useState<BusinessTypeWithPresetsResponse | null>(null);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const { data: businessTypes } = useInfiniteSearch<
    BusinessTypeWithPresetsResponse,
    GetBusinessTypePresetsQuery
  >({
    queryKey: ["business-type-presets", params.permanenceType],
    queryFn: getBusinessTypePresets,
    search: "",
    searchKey: "search",
    selected_id: params.businessType || undefined,
    enabled: true,
  });

  useEffect(() => {
    if (!params.businessType) {
      setSelectedTypeObj(null);
      return;
    }

    if (params.businessType && !selectedTypeObj && businessTypes.length > 0) {
      const found = businessTypes.find((bt) => bt.id === params.businessType);
      if (found) {
        setSelectedTypeObj(found);
      }
    }
  }, [params.businessType, businessTypes]);

  const activeTabConfig = STALL_PERMANENCE_TABS.find(
    (tab) => tab.value === params.permanenceType,
  )!;

  function toggleFacility(value: string) {
    const nextFacilities = params.facilities.includes(value)
      ? params.facilities.filter((v) => v !== value)
      : [...params.facilities, value];

    setParamValues({ facilities: nextFacilities });
  }

  const leftAsideRef = useRef<HTMLElement>(null);
  const rightAsideRef = useRef<HTMLElement>(null);

  const HEADER_OFFSET = 80;

  const leftOffsetY = useParallaxSidebarOffset(
    leftAsideRef,
    isFull,
    HEADER_OFFSET,
    16,
  );
  const rightOffsetY = useParallaxSidebarOffset(
    rightAsideRef,
    isFull,
    HEADER_OFFSET,
    16,
  );

  function applyPresetFor(
    typeDef: BusinessTypeWithPresetsResponse | null,
    forPermanence: StallPermanenceType,
  ): Partial<Omit<StallSearchSchemaType, "page" | "limit">> | null {
    if (!typeDef) return null;

    const preset = typeDef.permanence_presets.find(
      (item) => item.permanence === forPermanence,
    );

    if (!preset) return null;

    const rentKey =
      forPermanence === "temporary"
        ? "event"
        : preset.estimated_range?.month
          ? "month"
          : Object.keys(preset.estimated_range ?? {})[0];
    const rentEstimated = rentKey
      ? preset.estimated_range?.[rentKey]
      : undefined;
    const depositEstimated = rentKey
      ? preset.deposit_range?.[rentKey]
      : Object.values(preset.deposit_range ?? {})[0];

    const presetValues: Partial<Omit<StallSearchSchemaType, "page" | "limit">> =
      {
        propertyType: (preset.property_types ??
          []) as StallSearchSchemaType["propertyType"],
        placement: (preset.placement ||
          "") as StallSearchSchemaType["placement"],
        facilities: preset.facilities ?? [],
        landmarks: preset.landmarks ?? [],
        sizeRange:
          preset.size_range && preset.size_range.length === 2
            ? [preset.size_range[0], preset.size_range[1]]
            : undefined,
        floorCountRange:
          preset.floor_range && preset.floor_range.length === 2
            ? [preset.floor_range[0], preset.floor_range[1]]
            : undefined,
        operatingHoursCount: preset.operating_hours ?? null,
        operatingDaysCount: preset.operating_days ?? null,
        eventDurationDays:
          forPermanence === "temporary"
            ? (preset.event_duration_days ?? null)
            : null,
        is24Hours: forPermanence === "temporary" ? false : undefined,
        ...(rentEstimated
          ? {
              paymentCycle: rentKey as StallSearchSchemaType["paymentCycle"],
              rentRange: [rentEstimated.min, rentEstimated.max],
            }
          : forPermanence === "temporary"
            ? { paymentCycle: "event" as StallSearchSchemaType["paymentCycle"] }
            : {}),
        ...(depositEstimated
          ? { depositRange: [depositEstimated.min, depositEstimated.max] }
          : {}),
      };

    setParamValues(presetValues);
    return presetValues;
  }

  function handlePermanenceChange(next: StallPermanenceType) {
    clearBudgetApplied();
    const nextPreset = selectedTypeObj?.permanence_presets.find(
      (item) => item.permanence === next,
    );
    if (mode === "full") {
      commitPermanenceChange(mode, next, nextPreset ? params.businessType : "");
    }

    const presetValues = nextPreset
      ? applyPresetFor(selectedTypeObj, next)
      : null;

    setParamValues({
      permanenceType: next,
      businessType: nextPreset ? params.businessType : "",
      propertyType: [],
      placement: "",
      sizeRange: [STALL_SIZE_RANGE.min, STALL_SIZE_RANGE.max],
      floorCountRange: [FLOOR_COUNT_RANGE.min, FLOOR_COUNT_RANGE.max],
      facilities: [],
      landmarks: [],
      paymentCycle: next === "temporary" ? "event" : "",
      rentRange: [GENERAL_RENT_RANGE.min, GENERAL_RENT_RANGE.max],
      depositRange: [DEPOSIT_RANGE.min, DEPOSIT_RANGE.max],
      operatingDays: [],
      operatingDaysCount: null,
      operatingHoursCount: null,
      openingTime: "",
      closingTime: "",
      is24Hours: false,
      eventDurationDays: null,
      minDaysBeforeEvent: null,
      startDate: "",
      minLeasePeriod: "",
      ...(presetValues ?? {}),
    });

    if (!nextPreset) setSelectedTypeObj(null);
  }

  function handleBusinessTypeChange(
    value: string,
    selectedObj?: BusinessTypeWithPresetsResponse,
  ) {
    const typeDef = selectedObj ?? null;
    setSelectedTypeObj(typeDef);

    const presetValues = applyPresetFor(typeDef, params.permanenceType);
    setParamValues({ businessType: value, ...(presetValues ?? {}) });
  }

  function handleApplyBusinessPreset() {
    if (!selectedTypeObj || !params.businessType) return;

    const presetValues = applyPresetFor(selectedTypeObj, params.permanenceType);
    const nextValues = {
      businessType: params.businessType,
      ...(presetValues ?? {}),
    };
    setParamValues(nextValues);
    commitPresetSearch(mode, nextValues);
  }

  useEffect(() => {
    const allowed = getAllowedPlacements(
      params.propertyType,
      params.permanenceType,
    );
    if (params.placement && !allowed.includes(params.placement)) {
      setParamValues({ placement: "" });
    }
  }, [params.propertyType, params.permanenceType]);

  function handleSearch() {
    commitPrimarySearch(mode);
  }

  function resetAllFilters() {
    setSelectedTypeObj(null);
    clearBudgetApplied();
    setParamValues({
      permanenceType: "permanent",
      location: "",
      propertyType: [],
      placement: "",
      businessType: "",
      facilities: [],
      landmarks: [],
      rentRange: [GENERAL_RENT_RANGE.min, GENERAL_RENT_RANGE.max],
      depositRange: [DEPOSIT_RANGE.min, DEPOSIT_RANGE.max],
      sizeRange: [STALL_SIZE_RANGE.min, STALL_SIZE_RANGE.max],
      floorCountRange: [FLOOR_COUNT_RANGE.min, FLOOR_COUNT_RANGE.max],
      startDate: "",
      minLeasePeriod: "",
      paymentCycle: "",
      operatingDays: [],
      operatingDaysCount: null,
      operatingHoursCount: null,
      openingTime: "",
      closingTime: "",
      is24Hours: false,
      eventDurationDays: null,
      minDaysBeforeEvent: null,
    });

    clearSearchParams(mode);
  }

  const landmarksActiveCount = params.landmarks.length;

  const primaryActiveCount =
    (params.location ? 1 : 0) +
    (params.businessType ? 1 : 0) +
    (params.permanenceType !== "permanent" ? 1 : 0);

  const isPermanent = params.permanenceType === "permanent";
  const isTemporary = params.permanenceType === "temporary";
  const hasSpaceSize =
    params.permanenceType === "permanent" ||
    params.permanenceType === "semi-permanent";
  const hasOperatingSchedule = params.permanenceType !== "permanent";

  const spaceDetailsActiveCount =
    (params.placement ? 1 : 0) +
    (isPermanent &&
    (params.floorCountRange[0] !== FLOOR_COUNT_RANGE.min ||
      params.floorCountRange[1] !== FLOOR_COUNT_RANGE.max)
      ? 1
      : 0) +
    (hasSpaceSize &&
    (params.sizeRange[0] !== STALL_SIZE_RANGE.min ||
      params.sizeRange[1] !== STALL_SIZE_RANGE.max)
      ? 1
      : 0) +
    (hasOperatingSchedule && params.operatingDaysCount !== null ? 1 : 0) +
    (hasOperatingSchedule && params.operatingHoursCount !== null ? 1 : 0) +
    (params.permanenceType === "semi-permanent" && params.is24Hours ? 1 : 0) +
    (isTemporary && params.eventDurationDays !== null ? 1 : 0);

  const propertyTypeActiveCount = params.propertyType.length;
  const spaceActiveCount = spaceDetailsActiveCount + propertyTypeActiveCount;

  const budgetActiveCount = budgetApplied
    ? (params.paymentCycle ? 1 : 0) +
      (params.rentRange[0] > GENERAL_RENT_RANGE.min ||
      params.rentRange[1] < GENERAL_RENT_RANGE.max
        ? 1
        : 0) +
      (params.depositRange[0] > DEPOSIT_RANGE.min ||
      params.depositRange[1] < DEPOSIT_RANGE.max
        ? 1
        : 0)
    : 0;

  const leaseTermsActiveCount =
    (!isTemporary && params.startDate ? 1 : 0) +
    (!isTemporary && params.minLeasePeriod ? 1 : 0) +
    (!isPermanent && params.operatingDays.length ? 1 : 0) +
    (!isPermanent && params.openingTime ? 1 : 0) +
    (!isPermanent && params.closingTime ? 1 : 0) +
    (isTemporary && params.minDaysBeforeEvent !== null ? 1 : 0);

  const facilitiesActiveCount = params.facilities.length;
  const budgetFacilitiesActiveCount = budgetActiveCount + facilitiesActiveCount;

  const totalActiveFilterCount =
    primaryActiveCount +
    landmarksActiveCount +
    spaceActiveCount +
    budgetActiveCount +
    leaseTermsActiveCount +
    facilitiesActiveCount;

  const renderLandmarkCard = () => (
    <div className="space-y-1 rounded-2xl border border-border bg-card p-4 shadow-xs">
      <div className="mb-2 flex items-center justify-between border-b border-border pb-2">
        <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          {t("landmark_panel.title")}
        </span>
        {landmarksActiveCount > 0 && (
          <button
            type="button"
            onClick={() => {
              setParamValues({ landmarks: [] });
              clearSearchParams(mode, ["landmarks"]);
            }}
            className="flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
        )}
      </div>
      <FilterAccordionSection
        title={t("sections.landmarks")}
        activeCount={landmarksActiveCount}
        onApply={() => commitLandmarksSearch(mode)}
      >
        <LandmarkRadiusPicker
          selected={params.landmarks}
          onChange={(landmarks) => {
            setParamValues({ landmarks });
          }}
        />
      </FilterAccordionSection>
    </div>
  );

  const renderSpaceCard = () => (
    <div className="space-y-4 rounded-2xl border border-border bg-card p-4 shadow-xs">
      <div className="flex items-center justify-between border-b border-border pb-2">
        <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Space
        </span>
        {spaceActiveCount > 0 && (
          <button
            type="button"
            onClick={() => {
              setParamValues({
                placement: "",
                propertyType: [],
                sizeRange: [STALL_SIZE_RANGE.min, STALL_SIZE_RANGE.max],
                floorCountRange: [FLOOR_COUNT_RANGE.min, FLOOR_COUNT_RANGE.max],
                operatingDaysCount: null,
                operatingHoursCount: null,
                is24Hours: false,
                eventDurationDays: null,
              });
              clearSearchParams(mode, [
                "placement",
                "propertyType",
                "sizeRange",
                "floorCountRange",
                "operatingDaysCount",
                "operatingHoursCount",
                "is24Hours",
                "eventDurationDays",
              ]);
            }}
            className="flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
        )}
      </div>

      <div className="space-y-1">
        <FilterAccordionSection
          title={t("sections.space_details")}
          activeCount={spaceDetailsActiveCount}
          onApply={() => commitSpaceDetailsSearch(mode)}
        >
          <StallSpaceFilter
            permanenceType={params.permanenceType}
            selectedPropertyTypes={params.propertyType}
            placement={params.placement}
            onPlacementChange={(placement) => {
              setParamValues({ placement });
            }}
            floorCount={params.floorCountRange}
            onFloorCountChange={(floorCountRange) => {
              setParamValues({ floorCountRange });
            }}
            stallSize={params.sizeRange}
            onStallSizeChange={(sizeRange) => {
              setParamValues({ sizeRange });
            }}
            operatingDaysCount={params.operatingDaysCount}
            onOperatingDaysCountChange={(operatingDaysCount) => {
              setParamValues({ operatingDaysCount });
            }}
            operatingHoursCount={params.operatingHoursCount}
            onOperatingHoursCountChange={(operatingHoursCount) => {
              setParamValues({ operatingHoursCount });
            }}
            is24Hours={params.is24Hours}
            onIs24HoursChange={(is24Hours) => {
              setParamValues({ is24Hours });
            }}
            eventDurationDays={params.eventDurationDays}
            onEventDurationDaysChange={(eventDurationDays) => {
              setParamValues({ eventDurationDays });
            }}
          />
        </FilterAccordionSection>

        <FilterAccordionSection
          title={t("sections.property_type")}
          activeCount={propertyTypeActiveCount}
          onApply={() => commitPropertyTypeSearch(mode)}
        >
          <PropertyTypePicker
            value={params.propertyType}
            onChange={(propertyType) => {
              setParamValues({ propertyType });
            }}
            permanenceType={params.permanenceType}
          />
        </FilterAccordionSection>
      </div>
    </div>
  );

  const renderBudgetCard = () => (
    <div className="space-y-1 rounded-2xl border border-border bg-card p-4 shadow-xs">
      <div className="mb-2 flex items-center justify-between border-b border-border pb-2">
        <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          {t("sections.pricing_facilities")}
        </span>
        {budgetFacilitiesActiveCount > 0 && (
          <button
            type="button"
            onClick={() => {
              setParamValues({
                paymentCycle: isTemporary ? "event" : "",
                rentRange: [GENERAL_RENT_RANGE.min, GENERAL_RENT_RANGE.max],
                depositRange: [DEPOSIT_RANGE.min, DEPOSIT_RANGE.max],
                facilities: [],
              });
              clearBudgetApplied();
              clearSearchParams(mode, [
                "paymentCycle",
                "rentRange",
                "depositRange",
                "facilities",
              ]);
            }}
            className="flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
        )}
      </div>
      <FilterAccordionSection
        title={t("sections.pricing")}
        activeCount={budgetActiveCount}
        onApply={() => commitBudgetSearch(mode)}
      >
        <StallSearchBudgetFilters
          paymentCycle={isTemporary ? "event" : params.paymentCycle}
          onPaymentCycleChange={(nextCycle) => {
            const effectiveCycle = isTemporary ? "event" : nextCycle;
            const preset = selectedTypeObj?.permanence_presets.find(
              (item) => item.permanence === params.permanenceType,
            );

            const rentEstimated = effectiveCycle
              ? preset?.estimated_range?.[effectiveCycle]
              : undefined;
            const depositEstimated = effectiveCycle
              ? preset?.deposit_range?.[effectiveCycle]
              : undefined;

            const fallbackRent = getRentRangeConfig(effectiveCycle);

            setParamValues({
              paymentCycle: effectiveCycle,
              rentRange: rentEstimated
                ? [rentEstimated.min, rentEstimated.max]
                : [fallbackRent.min, fallbackRent.max],
              depositRange: depositEstimated
                ? [depositEstimated.min, depositEstimated.max]
                : [DEPOSIT_RANGE.min, DEPOSIT_RANGE.max],
            });
          }}
          allowedPaymentCycles={activeTabConfig.allowedPaymentCycles}
          rentRange={params.rentRange}
          onRentRangeChange={(rentRange) => {
            setParamValues({ rentRange });
          }}
          depositRange={params.depositRange}
          onDepositRangeChange={(depositRange) => {
            setParamValues({ depositRange });
          }}
        />
      </FilterAccordionSection>

      <FilterAccordionSection
        title={t("facility_panel.options")}
        activeCount={facilitiesActiveCount}
        onApply={() => commitFacilitiesSearch(mode)}
      >
        <FacilityPicker
          selected={params.facilities}
          onToggle={toggleFacility}
          selectedPropertyTypes={params.propertyType}
          permanenceType={params.permanenceType}
          size="sidebar"
        />
      </FilterAccordionSection>
    </div>
  );

  const renderLeaseTermCard = () => (
    <div className="space-y-4 rounded-2xl border border-border bg-card p-4 shadow-xs">
      <div className="flex items-center justify-between border-b border-border pb-2">
        <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          {isTemporary ? "Event Term" : "Lease Term"}
        </span>
        {leaseTermsActiveCount > 0 && (
          <button
            type="button"
            onClick={() => {
              setParamValues({
                startDate: "",
                minLeasePeriod: "",
                operatingDays: [],
                openingTime: "",
                closingTime: "",
                minDaysBeforeEvent: null,
              });
              clearSearchParams(mode, [
                "startDate",
                "minLeasePeriod",
                "operatingDays",
                "openingTime",
                "closingTime",
                "minDaysBeforeEvent",
              ]);
            }}
            className="flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
        )}
      </div>

      <div className="space-y-1">
        <FilterAccordionSection
          title={t("sections.lease_terms")}
          activeCount={leaseTermsActiveCount}
          onApply={() => commitLeaseTermsSearch(mode)}
        >
          <LeaseTermsPicker
            permanenceType={params.permanenceType}
            operatingDays={params.operatingDays}
            onOperatingDaysChange={(operatingDays) => {
              setParamValues({ operatingDays });
            }}
            openingTime={params.openingTime}
            onOpeningTimeChange={(openingTime) => {
              setParamValues({ openingTime });
            }}
            closingTime={params.closingTime}
            onClosingTimeChange={(closingTime) => {
              setParamValues({ closingTime });
            }}
            startDate={params.startDate}
            onStartDateChange={(startDate) => {
              setParamValues({ startDate });
            }}
            minLeasePeriod={params.minLeasePeriod}
            onMinLeasePeriodChange={(minLeasePeriod) => {
              setParamValues({ minLeasePeriod });
            }}
            minDaysBeforeEvent={params.minDaysBeforeEvent}
            onMinDaysBeforeEventChange={(minDaysBeforeEvent) => {
              setParamValues({ minDaysBeforeEvent });
            }}
          />
        </FilterAccordionSection>
      </div>
    </div>
  );

  return (
    <div className="w-full space-y-6">
      <div
        className={cn(
          "rounded-2xl border border-border bg-card shadow-xs",
          isFull ? "p-4 sm:p-5" : "p-3 shadow-lg shadow-primary/5 sm:p-4",
        )}
      >
        <StallSearchPrimaryRow
          isFull={isFull}
          location={params.location}
          onLocationChange={(location) => {
            setParamValues({ location });
          }}
          businessType={params.businessType}
          onBusinessTypeChange={handleBusinessTypeChange}
          hasBusinessTypePreset={Boolean(
            selectedTypeObj?.permanence_presets.some(
              (preset) => preset.permanence === params.permanenceType,
            ),
          )}
          onApplyBusinessPreset={handleApplyBusinessPreset}
          permanenceType={params.permanenceType}
          onPermanenceChange={handlePermanenceChange}
          onSearch={handleSearch}
        />
      </div>

      {isFull && (
        <StallPermanenceTabs
          value={params.permanenceType}
          onChange={handlePermanenceChange}
          mode="full"
        />
      )}

      {isFull && (
        <div className="flex items-center lg:hidden">
          <Button
            variant="outline-primary"
            onClick={() => setShowMobileFilters((p) => !p)}
            className="w-full justify-between rounded-xl font-semibold"
          >
            <span className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4" />
              {showMobileFilters
                ? t("hide_filters")
                : t("show_filters", {
                    count:
                      totalActiveFilterCount > 0
                        ? `(${totalActiveFilterCount})`
                        : "",
                  })}
            </span>
            {showMobileFilters ? (
              <span className="flex items-center gap-2">
                {totalActiveFilterCount > 0 && (
                  <Badge
                    variant="secondary"
                    className="h-5 rounded-full bg-primary/10 px-2 text-[10px] font-bold text-primary"
                  >
                    {totalActiveFilterCount}
                  </Badge>
                )}
                <X className="h-4 w-4" />
              </span>
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </Button>
        </div>
      )}

      {isFull && showMobileFilters && (
        <div className="animate-in fade-in zoom-in-95 space-y-4 rounded-2xl border border-border bg-card p-4 shadow-sm lg:hidden">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              {t("all_search_filters")}
            </span>
            {totalActiveFilterCount > 0 && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
              >
                <RotateCcw className="h-3 w-3" />
                {t("reset_all")}
              </button>
            )}
          </div>

          <div className="space-y-4">
            {renderSpaceCard()}
            {renderLandmarkCard()}
            {renderBudgetCard()}
            {renderLeaseTermCard()}
          </div>
        </div>
      )}

      {isFull && (
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[280px_minmax(0,1fr)_280px]">
          <aside
            ref={leftAsideRef}
            style={{ transform: `translate3d(0, ${leftOffsetY}px, 0)` }}
            className="hidden space-y-6 will-change-transform lg:block"
          >
            {renderSpaceCard()}
            {renderLandmarkCard()}
          </aside>

          <main className="min-w-0 space-y-4 self-start">
            {totalActiveFilterCount > 0 && (
              <div className="hidden items-center justify-between rounded-xl border border-border bg-card px-4 py-2.5 shadow-2xs lg:flex">
                <span className="text-xs font-medium text-muted-foreground">
                  Active filters applied ({totalActiveFilterCount})
                </span>
                <Button
                  variant="ghost-primary"
                  size="sm"
                  onClick={resetAllFilters}
                  className="h-7 gap-1.5 text-xs font-semibold hover:underline"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset all filters
                </Button>
              </div>
            )}

            {children ?? (
              <div className="flex h-full min-h-60 items-center justify-center rounded-2xl border border-dashed border-border text-sm text-muted-foreground">
                {t("listing_placeholder")}
              </div>
            )}
          </main>

          <aside
            ref={rightAsideRef}
            style={{ transform: `translate3d(0, ${rightOffsetY}px, 0)` }}
            className="hidden space-y-6 will-change-transform lg:block"
          >
            {renderBudgetCard()}
            {renderLeaseTermCard()}
          </aside>
        </div>
      )}

      {!isFull && <StallSearchFooter />}
    </div>
  );
}
