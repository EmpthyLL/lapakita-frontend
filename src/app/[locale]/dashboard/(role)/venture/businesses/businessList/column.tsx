"use client";

import { OptionIcon } from "@/components/common/input/OptionIcon";
import { createColumnHelpers } from "@/components/common/long/data-display/constant";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Business } from "@/lib/data/schema/business/list_business";
import { cn } from "@/lib/utils";
import { Building2, Calendar, ExternalLink, Store, Tag } from "lucide-react";
import { getPlatformMeta } from "../[id]/component/config";
import { BusinessRowActions } from "./rowAction";

function formatCreatedAt(date: string | undefined) {
  if (!date) return "-";

  try {
    return new Date(date).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return date;
  }
}

export function useBusinessColumns() {
  const { field, action } = createColumnHelpers<Business>();

  return [
    field({
      key: "name",
      header: "Business",
      icon: Building2,
      primary: true,
      className: "font-semibold text-foreground",
      render: (_name, row) => (
        <div className="flex min-w-0 items-center gap-3">
          {row.logo_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={row.logo_url}
              alt={row.name}
              className="h-9 w-9 shrink-0 rounded-xl border border-border bg-muted/40 object-cover"
            />
          ) : (
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Building2 className="h-4 w-4" />
            </div>
          )}
          <span className="truncate group-hover:text-primary transition-colors">
            {row.name}
          </span>
        </div>
      ),
    }),
    field({
      key: "business_type_name",
      header: "Business Type",
      icon: Tag,
      render: (name) => (
        <span className="inline-flex items-center rounded-md bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
          {name || "-"}
        </span>
      ),
    }),
    field({
      key: "fronts",
      header: "Fronts",
      icon: Store,
      onCellClick: (event) => event.stopPropagation(),
      render: (_fronts, row) => {
        const fronts = row.fronts ?? [];
        const frontCount = row.total_fronts ?? fronts.length;

        return (
          <Popover>
            <PopoverTrigger asChild>
              <button
                type="button"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
              >
                <Store className="h-3.5 w-3.5 text-primary" />
                <span>
                  {frontCount} {frontCount === 1 ? "Front" : "Fronts"}
                </span>
              </button>
            </PopoverTrigger>
            <PopoverContent align="start" className="w-72 p-3">
              <div className="mb-2 flex items-center justify-between border-b border-border pb-2">
                <span className="text-xs font-semibold text-foreground">
                  {row.name} — Fronts
                </span>
                <span className="text-[11px] font-mono text-muted-foreground">
                  {frontCount}
                </span>
              </div>

              {fronts.length === 0 ? (
                <p className="py-3 text-center text-xs text-muted-foreground">
                  No fronts registered yet.
                </p>
              ) : (
                <ul className="max-h-60 space-y-2 overflow-y-auto">
                  {fronts.map((front) => {
                    const meta = getPlatformMeta(front.platform);
                    return (
                      <li
                        key={front.id}
                        className="flex items-center justify-between gap-2 rounded-xl border border-border/70 bg-secondary/20 p-2 text-xs"
                      >
                        <div className="flex min-w-0 items-center gap-2">
                          <OptionIcon
                            icon={meta.logo}
                            size={16}
                            alt={meta.label}
                            className="shrink-0 text-primary"
                          />
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-foreground">
                              {front.store_name}
                            </p>
                            <p className="text-[10px] text-muted-foreground">
                              {meta.label}
                            </p>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-1.5">
                          <span
                            className={cn(
                              "rounded-full px-1.5 py-0.5 text-[10px] font-medium",
                              front.is_active
                                ? "bg-success/10 text-success"
                                : "bg-muted text-muted-foreground",
                            )}
                          >
                            {front.is_active ? "Active" : "Inactive"}
                          </span>
                          {front.store_url && (
                            <a
                              href={front.store_url}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`Open ${front.store_name}`}
                              className="rounded-md p-1 text-muted-foreground hover:bg-secondary hover:text-primary"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </PopoverContent>
          </Popover>
        );
      },
    }),
    field({
      key: "created_at",
      header: "Created At",
      icon: Calendar,
      className: "text-xs font-mono text-muted-foreground",
      render: (date) => formatCreatedAt(date),
    }),
    action({
      header: "Actions",
      className: "w-24 text-right",
      render: (row, index, actionCtx) => (
        <BusinessRowActions row={row} index={index} action={actionCtx} />
      ),
    }),
  ];
}
