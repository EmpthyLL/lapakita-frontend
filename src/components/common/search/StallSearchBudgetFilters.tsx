"use client";

import { formatCurrency } from "@/lib/utils";
import {
  DEPOSIT_RANGE,
  PAYMENT_CYCLE_OPTIONS,
  RENT_RANGE_BY_CYCLE,
  getAllowedRentRange,
} from "../../../lib/data/schema/stall/constants/range";
import { PaymentCycle } from "../../../lib/data/schema/stall/constants/types";
import { RangeInput } from "../input/RangeInput";
import { SegmentedToggle } from "../input/SegmentedToggle";

interface StallSearchBudgetFiltersProps {
  paymentCycle: PaymentCycle | "";
  onPaymentCycleChange: (value: PaymentCycle | "") => void;
  rentRange: [number, number];
  onRentRangeChange: (value: [number, number]) => void;
  depositRange: [number, number];
  onDepositRangeChange: (value: [number, number]) => void;
  allowedPaymentCycles: PaymentCycle[];
}

export function StallSearchBudgetFilters({
  paymentCycle,
  onPaymentCycleChange,
  rentRange,
  onRentRangeChange,
  depositRange,
  onDepositRangeChange,
  allowedPaymentCycles,
}: StallSearchBudgetFiltersProps) {
  const cycleOptions = PAYMENT_CYCLE_OPTIONS.filter((option) =>
    allowedPaymentCycles.includes(option.value),
  );
  const activeRentLimit = paymentCycle
    ? RENT_RANGE_BY_CYCLE[paymentCycle]
    : getAllowedRentRange(allowedPaymentCycles);

  return (
    <div className="space-y-5">
      {cycleOptions.length === 1 ? (
        <div className="flex items-center justify-between rounded-xl border border-border bg-secondary/30 px-3 py-2">
          <p className="text-xs font-semibold text-muted-foreground">
            Payment cycle
          </p>
          <span className="text-xs font-bold text-primary">
            {cycleOptions[0].label}
          </span>
        </div>
      ) : (
        <div>
          <p className="mb-2 text-xs font-semibold text-muted-foreground">
            Payment cycle
          </p>
          <SegmentedToggle
            value={paymentCycle}
            onChange={(value) =>
              onPaymentCycleChange(value as PaymentCycle | "")
            }
            options={cycleOptions}
          />
        </div>
      )}

      <RangeInput
        label="Rent"
        min={activeRentLimit.min}
        max={activeRentLimit.max}
        step={activeRentLimit.step}
        value={rentRange}
        onChange={onRentRangeChange}
        formatValue={(value) => formatCurrency(value, "Rp ")}
        prefix="Rp "
      />

      <RangeInput
        label="Deposit"
        min={DEPOSIT_RANGE.min}
        max={DEPOSIT_RANGE.max}
        step={DEPOSIT_RANGE.step}
        value={depositRange}
        onChange={onDepositRangeChange}
        formatValue={(value) => formatCurrency(value, "Rp ")}
        prefix="Rp "
      />
    </div>
  );
}
