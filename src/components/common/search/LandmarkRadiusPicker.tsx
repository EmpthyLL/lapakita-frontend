"use client";

import { cn } from "@/lib/utils";
import { Check, MapPin } from "lucide-react";
import { LANDMARK_CATEGORIES } from "../../../lib/data/schema/stall/constants/landmark";

interface LandmarkRadiusPickerProps {
  selected: string[];
  onChange: (values: string[]) => void;
}

export function LandmarkRadiusPicker({
  selected,
  onChange,
}: LandmarkRadiusPickerProps) {
  const selectedSet = new Set(selected);

  function toggleLandmark(value: string) {
    if (selectedSet.has(value)) {
      onChange(selected.filter((item) => item !== value));
    } else {
      onChange([...selected, value]);
    }
  }

  return (
    <div className="space-y-2.5">
      <p className="text-[11px] leading-snug text-muted-foreground">
        Select nearby landmarks you want your stall to be close to.
      </p>

      <div className="flex flex-wrap gap-2">
        {LANDMARK_CATEGORIES.map((item) => {
          const active = selectedSet.has(item.value);
          const Icon = item.icon ?? MapPin;

          return (
            <button
              key={item.value}
              type="button"
              onClick={() => toggleLandmark(item.value)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all",
                active
                  ? "border-primary bg-primary/10 text-primary shadow-2xs"
                  : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground",
              )}
            >
              {active ? (
                <Check className="h-3.5 w-3.5 stroke-[2.5]" />
              ) : (
                <Icon className="h-3.5 w-3.5" />
              )}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
