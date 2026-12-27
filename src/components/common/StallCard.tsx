"use client";

import { Badge } from "@/components/ui/badge";
import {
  Stall,
  StallOperatingHours,
} from "@/lib/data/schema/stall/get_stall";
import { cn } from "@/lib/utils";
import { getStallConstantLabel } from "@/components/common/search/util/labels";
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
import { ReactNode, useState } from "react";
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
      count ||
      days.reduce((total, day) => total + (daysByPreset[day] ?? 1), 0);
    return operatingDayCount > 0
      ? t("days_per_week", { count: operatingDayCount })
      : t("any_days");
  }

  function getOperatingHoursLabel(hours: StallOperatingHours) {
    if (hours.is24Hours) return t("open_24_hours");
    if (!hours.open || !hours.close) return "—";
    return `${hours.open}–${hours.close}`;
  }

  function getEventTimingLabel(stall: Extract<Stall, { permanenceType: "temporary" }>) {
    const start =
      stall.event.daysUntilEventStart <= 0
        ? t("event_started")
        : t("starts_in_days", { count: stall.event.daysUntilEventStart });
    const deadline =
      stall.event.registrationDeadlineDays <= 0
        ? t("registration_closed")
        : t("registration_deadline_in", {
            count: stall.event.registrationDeadlineDays,
          });
    return `${start} · ${deadline}`;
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
          {
            key: "minimum-lease",
            icon: CalendarDays,
            label:
              s.lease.minimumLeaseMonths > 0
                ? t("minimum_lease", { count: s.lease.minimumLeaseMonths })
                : t("any_lease"),
          },
          {
            key: "placement",
            icon: MapPin,
            label: getStallConstantLabel("placement", stall.placement),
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
          {
            key: "minimum-lease",
            icon: CalendarDays,
            label:
              s.lease.minimumLeaseMonths > 0
                ? t("minimum_lease", { count: s.lease.minimumLeaseMonths })
                : t("any_lease"),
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
          {
            key: "event-dates",
            icon: Clock,
            label: getEventTimingLabel(s),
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
    (t) => t.value === stall.permanenceType,
  );
  const PermanenceIcon = permanenceTab?.icon;

  const paymentPeriodObj = PAYMENT_CYCLE_OPTIONS.find(
    (p) => p.value === stall.cheapestPricePeriod,
  );
  const periodLabel =
    paymentPeriodObj?.label.toLowerCase() ?? stall.cheapestPricePeriod;

  const metaChips = getContextualMeta(stall);

  function handleToggleSave(e: React.MouseEvent) {
    e.preventDefault();
    setSaved((s) => !s);
  }

  const topBadges = (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border-none bg-black/60 px-2 py-0.5 text-[10px] font-medium text-white whitespace-nowrap backdrop-blur-md">
        {PropertyIcon && <PropertyIcon className="h-3 w-3" />}
        {propertyLabel}
      </span>
      {permanenceTab && (
        <span
          className={cn(
            "inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border-none px-2 py-0.5 text-[10px] font-medium whitespace-nowrap backdrop-blur-md",
            PERMANENCE_BADGE_STYLE[stall.permanenceType],
          )}
        >
          {PermanenceIcon && <PermanenceIcon className="h-3 w-3" />}
          {permanenceTab.shortLabel}
        </span>
      )}
    </div>
  );

  const ratingBadge: ReactNode =
    stall.reviewCount > 0 ? (
      <Badge
        variant={"glass"}
        className="h-auto gap-1 rounded-lg px-2 py-1 text-xs font-bold shadow-xs backdrop-blur-md [&>svg]:size-3.5!"
      >
        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
        <span>{stall.rating.toFixed(1)}</span>
      </Badge>
    ) : null;

  const metaRow = (
    <div className="mt-2.5 grid h-16 grid-cols-2 grid-rows-2 gap-1.5">
      {metaChips.map((chip) => {
        const Icon = chip.icon;
        return (
          <div
            key={chip.key}
            className="flex min-w-0 items-center gap-1.5 rounded-md bg-secondary/60 px-2 text-[11px] font-medium text-foreground"
            title={chip.label}
          >
            <Icon className="h-3.5 w-3.5 shrink-0 text-primary" />
            <span className="truncate">{chip.label}</span>
          </div>
        );
      })}
    </div>
  );

  if (variant === "grid") {
    return (
      <a
        href={`/stalls/${stall.id}`}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xs transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md hover:shadow-primary/5"
      >
        <div className="relative h-44 w-full shrink-0 overflow-hidden bg-muted">
          <Image
            src={stall.imageUrl}
            alt={stall.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/60 via-black/5 to-black/25" />

          <div className="absolute inset-x-2.5 top-2.5 flex items-start justify-between gap-2">
            {topBadges}
            <button
              type="button"
              onClick={handleToggleSave}
              aria-label={saved ? t("remove_saved") : t("save_stall")}
              aria-pressed={saved}
              className={cn(
                "flex h-7 w-7 shrink-0 items-center justify-center rounded-full backdrop-blur-md transition-all outline-none",
                saved
                  ? "bg-white text-destructive shadow-xs"
                  : "bg-black/40 text-white opacity-0 hover:bg-black/60 group-hover:opacity-100",
              )}
            >
              <Heart
                className={cn(
                  "h-3.5 w-3.5 transition-transform",
                  saved && "scale-110 fill-destructive",
                )}
              />
            </button>
          </div>

          {ratingBadge && (
            <div className="absolute bottom-2.5 left-2.5">{ratingBadge}</div>
          )}
        </div>

        <div className="flex flex-1 flex-col p-3.5">
          <h3 className="line-clamp-2 h-10 text-sm font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
            {stall.title}
          </h3>

          <div className="mt-2 flex h-4 min-w-0 items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" />
            <span className="truncate">
              {stall.location.area}, {stall.location.city}
            </span>
          </div>

          {metaRow}

          <div className="mt-auto border-t border-border/60 pt-2.5">
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              {t("starts_from")}
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-base font-bold text-primary">
                {stall.cheapestPriceFormatted}
              </span>
              <span className="text-[11px] font-medium text-muted-foreground">
                / {periodLabel}
              </span>
            </div>
          </div>
        </div>
      </a>
    );
  }

  return (
    <a
      href={`/stalls/${stall.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xs transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md hover:shadow-primary/5 sm:flex-row sm:items-stretch"
    >
      <div className="relative h-48 w-full shrink-0 overflow-hidden bg-muted sm:h-auto sm:w-52 md:w-56">
        <Image
          src={stall.imageUrl}
          alt={stall.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/60 via-black/10 to-black/30" />

        <div className="absolute inset-x-2.5 top-2.5 flex items-start justify-between gap-2">
          {topBadges}
          <button
            type="button"
            onClick={handleToggleSave}
            aria-label={saved ? t("remove_saved") : t("save_stall")}
            aria-pressed={saved}
            className={cn(
              "flex h-7 w-7 shrink-0 items-center justify-center rounded-full backdrop-blur-md transition-all outline-none",
              saved
                ? "bg-white text-destructive shadow-xs"
                : "bg-black/40 text-white opacity-0 hover:bg-black/60 group-hover:opacity-100",
            )}
          >
            <Heart
              className={cn(
                "h-3.5 w-3.5 transition-transform",
                saved && "scale-110 fill-destructive",
              )}
            />
          </button>
        </div>

        {stall.reviewCount > 0 && (
          <Badge
            className="absolute bottom-2.5 left-2.5 h-auto gap-1 rounded-lg bg px-2 py-1 text-xs font-bold shadow-xs [&>svg]:size-3.5!"
            variant="secondary"
          >
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span>{stall.rating.toFixed(1)}</span>
            <span className="text-[10px] font-normal text-muted-foreground">
              ({stall.reviewCount})
            </span>
          </Badge>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="line-clamp-2 h-10 font-semibold text-foreground transition-colors group-hover:text-primary sm:text-base">
              {stall.title}
            </h3>
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary/80 text-muted-foreground transition-all group-hover:bg-primary group-hover:text-primary-foreground">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>

          <div className="mt-2 flex h-4 items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" />
            <span className="truncate">
              {stall.location.area}, {stall.location.city}
            </span>
          </div>

          {metaRow}
        </div>

        <div className="mt-auto border-t border-border/60 pt-2.5">
          <span className="block text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            {t("starts_from")}
          </span>
          <div className="flex items-baseline gap-1">
            <span className="text-lg font-bold text-primary sm:text-xl">
              {stall.cheapestPriceFormatted}
            </span>
            <span className="text-xs font-medium text-muted-foreground">
              / {periodLabel}
            </span>
          </div>
        </div>
      </div>
    </a>
  );
}
