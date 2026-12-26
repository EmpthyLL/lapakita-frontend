"use client";

import { CalendarClock } from "lucide-react";
import { OperatingScheduleFields } from "./OperatingScheduleFields";
import type { ComponentProps } from "react";
import { useTranslations } from "next-intl";

type ScheduleProps = Omit<
  ComponentProps<typeof OperatingScheduleFields>,
  "eventDurationDays" | "onEventDurationDaysChange"
>;

interface TemporarySpaceFieldsProps extends ScheduleProps {
  eventDurationDays: number | null;
  onEventDurationDaysChange: (value: number | null) => void;
}

export function TemporarySpaceFields({
  eventDurationDays,
  onEventDurationDaysChange,
  ...schedule
}: TemporarySpaceFieldsProps) {
  const t = useTranslations("common.search.stall_search.space_fields");

  return (
    <div className="flex flex-col gap-4">
      <p className="flex items-start gap-1.5 rounded-lg bg-primary/10 px-2.5 py-2 text-[11px] font-medium text-primary">
        <CalendarClock className="mt-0.5 h-3 w-3 shrink-0" />
        {t("temporary_note")}
      </p>
      <OperatingScheduleFields
        {...schedule}
        eventDurationDays={eventDurationDays}
        onEventDurationDaysChange={onEventDurationDaysChange}
      />
    </div>
  );
}
