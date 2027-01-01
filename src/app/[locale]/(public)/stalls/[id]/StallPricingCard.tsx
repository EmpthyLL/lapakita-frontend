"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { PaymentCycle } from "@/lib/data/schema/stall/constants/types";
import type { MultiPeriodPricing } from "@/lib/data/schema/stall/get_stall_detail";
import { cn, formatCurrency } from "@/lib/utils";
import { CalendarDays, ShieldCheck } from "lucide-react";
import { useState } from "react";

const CYCLE_LABEL: Record<PaymentCycle, string> = {
  event: "Event",
  month: "Monthly",
  quarter: "Quarterly",
  semester: "Semesterly",
  year: "Yearly",
};

const CYCLE_RATE_KEY: Record<PaymentCycle, keyof MultiPeriodPricing> = {
  event: "eventRate",
  month: "monthlyRate",
  quarter: "quarterlyRate",
  semester: "semesterlyRate",
  year: "yearlyRate",
};

export function StallPricingCard({ pricing }: { pricing: MultiPeriodPricing }) {
  const availableCycles = pricing.allowedPaymentCycles.filter(
    (value): value is PaymentCycle =>
      Object.prototype.hasOwnProperty.call(CYCLE_LABEL, value),
  );
  const [cycle, setCycle] = useState<PaymentCycle>(
    availableCycles[0] ?? "month",
  );
  const rate = pricing[CYCLE_RATE_KEY[cycle]] as number | undefined;

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm lg:sticky lg:top-24">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-baseline gap-1.5">
          <span className="text-2xl font-bold text-primary">
            Rp {rate ? formatCurrency(rate) : "—"}
          </span>
          <span className="text-sm text-muted-foreground">/ {cycle}</span>
        </div>
        <Badge variant="primary" className="h-auto px-2 py-0.5 text-[11px]">
          {CYCLE_LABEL[cycle]}
        </Badge>
      </div>

      {availableCycles.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {availableCycles.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCycle(c)}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                cycle === c
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-primary/10 hover:text-primary",
              )}
            >
              {CYCLE_LABEL[c]}
            </button>
          ))}
        </div>
      )}

      <div className="mt-5 space-y-2.5 border-t border-border pt-4 text-sm">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <ShieldCheck className="h-4 w-4 text-primary" />
            Security Deposit
          </span>
          <span className="font-medium text-foreground">
            Rp {formatCurrency(pricing.securityDeposit)}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <CalendarDays className="h-4 w-4 text-primary" />
            Payment Cycle
          </span>
          <span className="font-medium text-foreground">
            {CYCLE_LABEL[cycle]}
          </span>
        </div>
      </div>

      <Button size="lg" className="mt-5 w-full">
        Apply to Lease
      </Button>
      <p className="mt-2 text-center text-xs text-muted-foreground">
        Deposit held safely in escrow — price locked upon approval.
      </p>
    </div>
  );
}
