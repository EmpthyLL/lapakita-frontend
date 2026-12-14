"use client";

import { OptionIcon } from "@/components/common/input/OptionIcon";
import { createColumnHelpers } from "@/components/common/long/data-display/constant";
import { BusinessFrontResponse } from "@/lib/data/schema/business/business_front";
import { cn } from "@/lib/utils";
import { ExternalLink, Globe, Store, Tag } from "lucide-react";
import { getPlatformMeta } from "./config";
import { BusinessFrontRowActions } from "./frontRowAction";

export function useBusinessFrontColumns() {
  const { field, action } = createColumnHelpers<BusinessFrontResponse>();

  return [
    field({
      key: "store_name",
      header: "Store Name",
      icon: Store,
      primary: true,
      className: "font-semibold text-foreground",
    }),
    field({
      key: "platform",
      header: "Platform",
      icon: Tag,
      render: (platform) => {
        const meta = getPlatformMeta(String(platform));
        return (
          <div className="inline-flex items-center gap-2">
            <OptionIcon
              icon={meta.logo}
              size={16}
              alt={meta.label}
              className="shrink-0 text-primary"
            />
            <span className="text-xs font-semibold text-foreground">
              {meta.label}
            </span>
          </div>
        );
      },
    }),
    field({
      key: "store_url",
      header: "Store URL",
      icon: Globe,
      render: (url) =>
        url ? (
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex max-w-52 items-center gap-1 truncate text-xs font-medium text-primary hover:underline"
          >
            <span className="truncate">{url}</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" />
          </a>
        ) : (
          <span className="text-xs text-muted-foreground">-</span>
        ),
    }),
    field({
      key: "is_active",
      header: "Status",
      render: (isActive) => (
        <span
          className={cn(
            "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold",
            isActive
              ? "bg-success/10 text-success"
              : "bg-muted text-muted-foreground",
          )}
        >
          {isActive ? "Active" : "Inactive"}
        </span>
      ),
    }),
    action({
      header: "Actions",
      className: "w-24 text-right",
      render: (row, index, actionCtx) => (
        <BusinessFrontRowActions row={row} index={index} action={actionCtx} />
      ),
    }),
  ];
}
