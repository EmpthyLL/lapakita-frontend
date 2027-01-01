import {
  DayOfMonthValue,
  EventOperatingDaysValue,
  LeaseMonthsValue,
  LeasePeriodOption,
  PaymentCycle,
  PaymentCycleOption,
  RentRangeConfig,
  StartDateOption,
} from "./types";

export const GENERAL_RENT_RANGE: RentRangeConfig = {
  min: 300_000,
  max: 50_000_000,
  step: 250_000,
};

export const RENT_RANGE_BY_CYCLE: Record<PaymentCycle, RentRangeConfig> = {
  event: { min: 100_000, max: 15_000_000, step: 50_000 },
  month: { min: 300_000, max: 10_000_000, step: 50_000 },
  quarter: { min: 900_000, max: 25_000_000, step: 250_000 },
  semester: { min: 1_800_000, max: 45_000_000, step: 500_000 },
  year: { min: 3_500_000, max: 80_000_000, step: 1_000_000 },
};

export function getAllowedRentRange(
  allowedCycles: PaymentCycle[],
): RentRangeConfig {
  if (allowedCycles.length === 0) return GENERAL_RENT_RANGE;

  const configs = allowedCycles.map((c) => RENT_RANGE_BY_CYCLE[c]);
  const min = Math.min(...configs.map((c) => c.min));
  const max = Math.max(...configs.map((c) => c.max));
  const step = Math.min(...configs.map((c) => c.step));

  return { min, max, step };
}

export function getRentRangeConfig(cycle: PaymentCycle | ""): RentRangeConfig {
  if (!cycle) return GENERAL_RENT_RANGE;
  return RENT_RANGE_BY_CYCLE[cycle];
}

export const DEPOSIT_RANGE = {
  min: 100_000,
  max: 10_000_000,
  step: 50_000,
} as const;

// OPSI TANGGAL MULAI SEWA: PERMANENT & SEMI-PERMANENT
export const START_DATE_PRESETS: StartDateOption[] = [
  { value: 1, label: "1st of the month" },
  { value: 15, label: "15th of the month" },
  { value: "eom", label: "End of month" },
];

export const MIN_LEASE_PERIOD_PRESETS: LeasePeriodOption[] = [
  { value: "1m", label: "1 month", months: 1 },
  { value: "3m", label: "3 months", months: 3 },
  { value: "6m", label: "6 months", months: 6 },
  { value: "12m", label: "12 months", months: 12 },
];

export const PAYMENT_CYCLE_OPTIONS: PaymentCycleOption[] = [
  { value: "event", label: "Event" },
  { value: "month", label: "Monthly" },
  { value: "quarter", label: "Quarterly" },
  { value: "semester", label: "Semesterly" },
  { value: "year", label: "Yearly" },
];

// Opsi Pilihan Tanggal Bulanan (1 - 28) untuk Custom Permanent
export const DAY_OF_MONTH_OPTIONS: { value: DayOfMonthValue; label: string }[] =
  Array.from({ length: 28 }, (_, i) => ({
    value: i + 1,
    label: `Day ${i + 1}`,
  }));

export const LEASE_MONTHS_OPTIONS: {
  value: LeaseMonthsValue;
  label: string;
}[] = Array.from({ length: 12 }, (_, i) => {
  const month = i + 1;
  return {
    value: month,
    label: `${month} month${month > 1 ? "s" : ""}`,
  };
});

export const FLOOR_COUNT_RANGE = { min: 1, max: 4, step: 1 } as const;
export const STALL_SIZE_RANGE = { min: 2, max: 100, step: 1 } as const;

export const OPERATING_HOURS_PRESETS = [
  { openingTime: "08:00", closingTime: "17:00", label: "08:00 – 17:00" },
  { openingTime: "10:00", closingTime: "22:00", label: "10:00 – 22:00" },
  { openingTime: "09:00", closingTime: "21:00", label: "09:00 – 21:00" },
] as const;

export const EVENT_DURATION_PRESETS = [1, 2, 3, 5, 7, 14, 30] as const;
export const SEMI_PERMANENT_OPERATING_HOURS_PRESETS = [8, 10, 12, 16] as const;
export const TEMPORARY_OPERATING_HOURS_PRESETS = [3, 6, 8, 10, 12, 14] as const;
export const OPERATING_DAYS_COUNT_PRESETS = [2, 3, 5, 7] as const;

export const OPERATING_DAYS_PRESETS = [
  {
    value: "everyday",
    label: "Every day",
    days: [
      "monday",
      "tuesday",
      "wednesday",
      "thursday",
      "friday",
      "saturday",
      "sunday",
    ],
  },
  {
    value: "weekdays",
    label: "Weekdays",
    days: ["monday", "tuesday", "wednesday", "thursday", "friday"],
  },
  {
    value: "weekends",
    label: "Weekends",
    days: ["saturday", "sunday"],
  },
] as const;

export interface FilterOption<T = string> {
  value: T;
  label: string;
  description?: string;
}

export const EVENT_OPERATING_DAYS_OPTIONS: FilterOption<EventOperatingDaysValue>[] =
  [
    { value: "everyday", label: "Everyday (Full Week)" },
    { value: "weekends", label: "Weekends Only (Sat–Sun)" },
    { value: "weekdays", label: "Weekdays Only (Mon–Fri)" },
    { value: "flexible", label: "Custom / Intermittent Days" },
  ];

export const MIN_DAYS_BEFORE_EVENT_PRESETS = [
  { value: "1", label: "1 day" },
  { value: "3", label: "3 days" },
  { value: "7", label: "7 days" },
  { value: "14", label: "14 days" },
  { value: "30", label: "30 days" },
] as const;
