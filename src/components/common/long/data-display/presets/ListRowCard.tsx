"use client";

import { Badge } from "@/components/ui/badge";
import { ChevronRight } from "lucide-react";
import {
  ColumnConfig,
  DataDisplayActionContext,
  FieldColumnDef,
} from "../constant";

const NUMBER_BADGE_VARIANTS = [
  "info",
  "destructive",
  "success",
  "warning",
] as const;

export function ListRowCard<TData>({
  row,
  index,
  columns,
  action,
}: {
  row: TData;
  index: number;
  columns: ColumnConfig<TData>;
  action: DataDisplayActionContext<TData>;
}) {
  const fieldColumns = columns.fields ?? [];
  const actionColumns = (columns.actions ?? []).filter((c) => !c.hideInPreset);

  const titleColumn = fieldColumns.find((c) => c.primary) ?? fieldColumns[0];
  const titleKey = titleColumn?.key;

  const metaColumns: FieldColumnDef<TData, keyof TData>[] = [];
  for (const column of fieldColumns) {
    if (column.key !== titleKey && !column.hideInPreset) {
      metaColumns.push(column);
    }
  }

  const titleValue = titleColumn
    ? titleColumn.render
      ? titleColumn.render(row[titleColumn.key], row, index)
      : String(row[titleColumn.key] ?? "")
    : null;

  const displayIndex = String(index + 1).padStart(2, "0");
  const badgeVariant =
    NUMBER_BADGE_VARIANTS[index % NUMBER_BADGE_VARIANTS.length];

  return (
    <div className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md hover:shadow-primary/5">
      <Badge
        variant={badgeVariant}
        className="h-11 w-11 shrink-0 justify-center rounded-2xl p-0 font-mono font-bold"
      >
        {displayIndex}
      </Badge>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-foreground">
          {titleValue}
        </p>
        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
          {metaColumns.map((col) => {
            const Icon = col.icon;
            const value = col.render
              ? col.render(row[col.key], row, index)
              : String(row[col.key] ?? "");
            return (
              <Badge
                key={String(col.key)}
                variant="secondary"
                className="h-auto gap-1 rounded-lg px-2 py-0.5 text-[11px] font-medium"
              >
                {Icon && <Icon className="h-3 w-3 text-primary" />}
                {value}
              </Badge>
            );
          })}
        </div>
      </div>

      <div className="ml-auto flex items-center gap-2">
        {actionColumns.map((col, cIdx) => {
          const actionNode = col.render(row, index, action);

          return (
            <div
              key={`list-action-${cIdx}`}
              className="flex items-center justify-end"
              onClick={(event) => event.stopPropagation()}
            >
              {actionNode}
            </div>
          );
        })}

        <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground/50 transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
      </div>
    </div>
  );
}
