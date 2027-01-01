"use client";

import { Badge } from "@/components/ui/badge";
import { getStallConstantLabel } from "@/lib/data/schema/stall/constants/labels";
import { Stall, StallOperatingHours } from "@/lib/data/schema/stall/get_stall";
import { cn } from "@/lib/utils";
import {
  ArrowUpRight,
  CalendarDays,
  Clock,
  Heart,
  Layers,
  MapPin,
  Maximize2,
  Star,
  Timer,
} from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useState } from "react";
import {
  STALL_PERMANENCE_TABS,
  STALL_PROPERTY_TYPES,
} from "../../lib/data/schema/stall/constants/permanance";
import { PAYMENT_CYCLE_OPTIONS } from "../../lib/data/schema/stall/constants/range";

interface StallCardProps {
  stall: Stall;
  variant?: "row" | "grid";
}

const PERMANENCE_BADGE_STYLE: Record<string, string> = {
  permanent: "bg-emerald-500/90 text-white",
  "semi-permanent": "bg-sky-500/90 text-white",
  temporary: "bg-amber-500/90 text-white",
};

interface MetaChip {
  key: string;
  icon: typeof Maximize2;
  label: string;
}

export function StallCard({ stall, variant = "row" }: StallCardProps) {
  const [saved, setSaved] = useState(false);
  const t = useTranslations("common.stall_card");

  function getOperatingDaysLabel(days: string[], count: number) {
    const daysByPreset: Record<string, number> = {
      everyday: 7,
      weekdays: 5,
      weekends: 2,
    };
    const operatingDayCount =
      count || days.reduce((total, day) => total + (daysByPreset[day] ?? 1), 0);
    return operatingDayCount > 0
      ? t("days_per_week", { count: operatingDayCount })
      : t("any_days");
  }

  function getOperatingHoursLabel(hours: StallOperatingHours) {
    if (hours.is24Hours) return t("open_24_hours");
    if (!hours.open || !hours.close) return "—";
    return `${hours.open}–${hours.close}`;
  }

  function getContextualMeta(s: Stall): MetaChip[] {
    switch (s.permanenceType) {
      case "permanent":
        return [
          {
            key: "size",
            icon: Maximize2,
            label: `${s.space.sizeSqm} m²`,
          },
          {
            key: "floors",
            icon: Layers,
            label: t("floors", { count: s.space.floorCount }),
          },
        ];
      case "semi-permanent": {
        const hours = s.operatingHours;
        return [
          {
            key: "size",
            icon: Maximize2,
            label: `${s.sizeSqm} m²`,
          },
          {
            key: "operating-days",
            icon: CalendarDays,
            label: getOperatingDaysLabel(
              hours.operatingDays,
              hours.operatingDaysCount,
            ),
          },
          {
            key: "operating-hours",
            icon: Clock,
            label: getOperatingHoursLabel(hours),
          },
        ];
      }
      case "temporary": {
        const hours = s.operatingHours;
        return [
          {
            key: "event-duration",
            icon: Timer,
            label: t("days_event", { count: s.event.durationDays }),
          },
          {
            key: "operating-days",
            icon: CalendarDays,
            label: getOperatingDaysLabel(
              hours.operatingDays,
              hours.operatingDaysCount,
            ),
          },
          {
            key: "slots",
            icon: Layers,
            label: t("slots_left", { count: s.event.availableSlots }),
          },
        ];
      }
    }
  }

  const propertyTypeObj = STALL_PROPERTY_TYPES.find(
    (p) => p.value === stall.propertyType,
  );
  const PropertyIcon = propertyTypeObj?.icon;
  const propertyLabel = propertyTypeObj?.label ?? stall.propertyType;

  const permanenceTab = STALL_PERMANENCE_TABS.find(
    (tab) => tab.value === stall.permanenceType,
  );
  const PermanenceIcon = permanenceTab?.icon;
  const placementLabel = getStallConstantLabel("placement", stall.placement);

  const effectivePeriod =
    stall.permanenceType === "temporary" ? "event" : stall.cheapestPricePeriod;
  const paymentPeriodObj = PAYMENT_CYCLE_OPTIONS.find(
    (p) => p.value === effectivePeriod,
  );
  const periodLabel = paymentPeriodObj?.label.toLowerCase() ?? effectivePeriod;

  const metaChips = getContextualMeta(stall);

  function handleToggleSave(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    setSaved((s) => !s);
  }

  const mediaBadges = (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="inline-flex h-5 items-center gap-1 rounded-full bg-black/65 px-2 text-[10px] font-medium text-white backdrop-blur-xs">
        {PropertyIcon && <PropertyIcon className="h-3 w-3" />}
        {propertyLabel}
      </span>
      {permanenceTab && (
        <span
          className={cn(
            "inline-flex h-5 items-center gap-1 rounded-full px-2 text-[10px] font-medium backdrop-blur-xs",
            PERMANENCE_BADGE_STYLE[stall.permanenceType],
          )}
        >
          {PermanenceIcon && <PermanenceIcon className="h-3 w-3" />}
          {permanenceTab.shortLabel}
        </span>
      )}
      {stall.placement && (
        <span className="inline-flex h-5 items-center rounded-full bg-white/90 px-2 text-[10px] font-semibold text-foreground backdrop-blur-xs">
          {placementLabel}
        </span>
      )}
    </div>
  );

  const saveButton = (
    <button
      type="button"
      onClick={handleToggleSave}
      aria-label={saved ? t("remove_saved") : t("save_stall")}
      aria-pressed={saved}
      className={cn(
        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors",
        saved
          ? "border-destructive/30 bg-destructive/10 text-destructive"
          : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground",
      )}
    >
      <Heart className={cn("h-4 w-4", saved && "fill-destructive")} />
    </button>
  );

  const metaChipsRow = (
    <div className="mt-3 flex flex-wrap gap-1.5">
      {metaChips.map((chip) => {
        const Icon = chip.icon;
        return (
          <span
            key={chip.key}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border/70 bg-secondary/40 px-2.5 py-1 text-[11px] font-medium text-foreground"
          >
            <Icon className="h-3.5 w-3.5 shrink-0 text-primary" />
            {chip.label}
          </span>
        );
      })}
    </div>
  );

  const priceBlock = (
    <div className="flex items-baseline justify-between gap-2 border-t border-border/70 pt-3">
      <div>
        <span className="block text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          {t("starts_from")}
        </span>
        <div className="flex items-baseline gap-1">
          <span className="text-lg font-bold text-primary">
            {stall.cheapestPriceFormatted}
          </span>
          <span className="text-xs text-muted-foreground">/ {periodLabel}</span>
        </div>
      </div>

      <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary transition-transform group-hover:translate-x-0.5">
        Details
        <ArrowUpRight className="h-3.5 w-3.5" />
      </span>
    </div>
  );

  if (variant === "grid") {
    return (
      <a
        href={`/stalls/${stall.id}`}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xs transition-all hover:border-primary/40 hover:shadow-md"
      >
        <div className="relative h-44 w-full shrink-0 overflow-hidden bg-muted">
          <Image
            src={stall.imageUrl}
            alt={stall.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-black/25" />
          <div className="absolute inset-x-2.5 top-2.5">{mediaBadges}</div>
          {stall.reviewCount > 0 && (
            <Badge
              variant="glass"
              className="absolute bottom-2.5 left-2.5 h-auto gap-1 rounded-lg px-2 py-0.5 text-xs font-bold backdrop-blur-xs"
            >
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              {stall.rating.toFixed(1)}
            </Badge>
          )}
        </div>

        <div className="flex flex-1 flex-col gap-2.5 p-3.5">
          <div className="flex items-start justify-between gap-2">
            <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-foreground group-hover:text-primary">
              {stall.title}
            </h3>
            {saveButton}
          </div>

          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" />
            <span className="truncate">
              {stall.location.area}, {stall.location.city}
            </span>
          </p>

          {metaChipsRow}

          <div className="mt-auto pt-1">{priceBlock}</div>
        </div>
      </a>
    );
  }

  return (
    <a
      href={`/stalls/${stall.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xs transition-all hover:border-primary/40 hover:shadow-md sm:flex-row"
    >
      <div className="relative h-48 w-full shrink-0 overflow-hidden bg-muted sm:h-auto sm:w-60">
        <Image
          src={stall.imageUrl}
          alt={stall.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-black/25" />
        <div className="absolute inset-x-2.5 top-2.5">{mediaBadges}</div>
        {stall.reviewCount > 0 && (
          <Badge
            variant="secondary"
            className="absolute bottom-2.5 left-2.5 h-auto gap-1 rounded-lg px-2 py-0.5 text-xs font-bold shadow-xs"
          >
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {stall.rating.toFixed(1)}
            <span className="text-[10px] font-normal text-muted-foreground">
              ({stall.reviewCount})
            </span>
          </Badge>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between gap-3 p-4">
        <div>
          <div className="flex items-start justify-between gap-3">
            <h3 className="line-clamp-2 text-base font-semibold text-foreground group-hover:text-primary">
              {stall.title}
            </h3>
            {saveButton}
          </div>

          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-muted-foreground">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" />
            <span className="truncate">
              {stall.location.area}, {stall.location.city}
            </span>
          </p>

          {metaChipsRow}
        </div>

        {priceBlock}
      </div>
    </a>
  );
}
