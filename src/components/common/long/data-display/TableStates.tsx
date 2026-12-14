"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { TableCell, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { Inbox } from "lucide-react";
import { useTranslations } from "next-intl";

export function RowIndexBadge({ index }: { index: number }) {
  const tints = [
    "bg-primary/10 text-primary",
    "bg-primary/15 text-primary",
    "bg-primary/[0.08] text-primary/80",
  ];
  const tint = tints[index % tints.length];
  return (
    <span
      className={cn(
        "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold",
        tint,
      )}
    >
      {index + 1}
    </span>
  );
}

export function SkeletonRows({
  columnCount,
  rows = 6,
}: {
  columnCount: number;
  rows?: number;
}) {
  return (
    <>
      {Array.from({ length: rows }).map((_, r) => (
        <TableRow
          key={`skeleton-${r}`}
          className="block border-b border-border/60 hover:bg-transparent md:table-row md:border-x-0 md:border-t-0"
        >
          {Array.from({ length: columnCount }).map((_, c) => (
            <TableCell
              key={c}
              className={cn(
                "block border-b border-border/60 last:border-b-0 md:table-cell md:border-b-0",
                c === 0 && "hidden md:table-cell",
              )}
            >
              <Skeleton
                className="h-4 rounded-full bg-primary/10"
                style={{
                  width: c === 0 ? "60%" : `${60 + ((r + c) % 3) * 10}%`,
                }}
              />
            </TableCell>
          ))}
        </TableRow>
      ))}
    </>
  );
}

export function EmptyState({
  columnCount,
  text,
}: {
  columnCount: number;
  text?: string;
}) {
  const t = useTranslations("common.data_display");

  return (
    <TableRow className="block hover:bg-transparent md:table-row">
      <TableCell
        colSpan={columnCount}
        className="block py-14 text-center md:table-cell"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Inbox className="h-5 w-5" />
          </span>
          <p className="text-sm font-medium text-foreground">
            {text || t("empty_title")}
          </p>
          <p className="text-xs text-muted-foreground">{t("empty_subtitle")}</p>
        </div>
      </TableCell>
    </TableRow>
  );
}
