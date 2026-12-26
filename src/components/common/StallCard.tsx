"use client";

import { Badge } from "@/components/ui/badge";
import {
  Stall,
  StallOperatingHours,
} from "@/lib/data/schema/stall/get_stall";
import { cn } from "@/lib/utils";
import {
  AlertTriangle,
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
    const translatedDays: Record<string, string> = {
      monday: t("days.monday"),
      tuesday: t("days.tuesday"),
      wednesday: t("days.wednesday"),
      thursday: t("days.thursday"),
      friday: t("days.friday"),
      saturday: t("days.saturday"),
      sunday: t("days.sunday"),
      everyday: t("days.everyday"),
      weekdays: t("days.weekdays"),
      weekends: t("days.weekends"),
    };

    return days.length
      ? days.map((day) => translatedDays[day] ?? day).join(", ")
      : t("days_per_week", { count });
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
          ...(s.lease.minimumLeaseMonths > 0
            ? [
                {
                  key: "minimum-lease",
                  icon: CalendarDays,
                  label: t("minimum_lease", {
                    count: s.lease.minimumLeaseMonths,
                  }),
                },
              ]
            : []),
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
          ...(s.lease.minimumLeaseMonths > 0
            ? [
                {
                  key: "minimum-lease",
                  icon: CalendarDays,
                  label: t("minimum_lease", {
                    count: s.lease.minimumLeaseMonths,
                  }),
                },
              ]
            : []),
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
            key: "operating-hours",
            icon: Clock,
            label: getOperatingHoursLabel(hours),
          },
          {
            key: "slots",
            icon: Layers,
            label: t("available_slots", {
              available: s.event.availableSlots,
              total: s.event.totalSlots,
            }),
          },
        ];
      }
    }
  }

  function getRegistrationCountdown(
    s: Stall,
  ): { label: string; urgent: boolean } | null {
    if (s.permanenceType !== "temporary") return null;
    const days = s.event.registrationDeadlineDays;

    if (days <= 0) return { label: t("registration_closed"), urgent: true };
    if (days === 1) return { label: t("one_day_left"), urgent: true };
    return { label: t("days_left", { days }), urgent: days <= 7 };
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
  const countdown = getRegistrationCountdown(stall);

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
    <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
      {metaChips.map((chip) => {
        const Icon = chip.icon;
        return (
          <Badge
            key={chip.key}
            variant="secondary"
            className="h-auto gap-1 rounded-lg px-2 py-1 text-[11px] font-medium"
          >
            <Icon className="h-3 w-3 text-primary" />
            {chip.label}
          </Badge>
        );
      })}
      {countdown && (
        <Badge
          variant={countdown.urgent ? "warning" : "secondary"}
          className={cn(
            "h-auto gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold",
          )}
        >
          {countdown.urgent ? (
            <AlertTriangle className="h-3 w-3" />
          ) : (
            <Timer className="h-3 w-3 text-primary" />
          )}
          {countdown.label}
        </Badge>
      )}
    </div>
  );

  if (variant === "grid") {
    return (
      <a
        href={`/stalls/${stall.id}`}
        className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xs transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md hover:shadow-primary/5"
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
          <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
            {stall.title}
          </h3>

          <div className="mt-2 flex min-w-0 items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" />
            <span className="truncate">
              {stall.location.area}, {stall.location.city}
            </span>
          </div>

          {metaRow}

          <div className="mt-3 border-t border-border/60 pt-2.5">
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

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="line-clamp-2 font-semibold text-foreground transition-colors group-hover:text-primary sm:text-base">
              {stall.title}
            </h3>
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary/80 text-muted-foreground transition-all group-hover:bg-primary group-hover:text-primary-foreground">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>

          <div className="mt-2 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" />
            <span className="truncate">
              {stall.location.area}, {stall.location.city}
            </span>
          </div>

          {metaRow}
        </div>

        <div className="mt-3 border-t border-border/60 pt-2.5">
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
