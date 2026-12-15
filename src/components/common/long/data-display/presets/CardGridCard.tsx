"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ColumnConfig, DataDisplayActionContext } from "../constant";

const GLOW_TINTS = [
  "bg-info/15",
  "bg-destructive/15",
  "bg-success/15",
  "bg-warning/15",
];

const NUMBER_BADGE_VARIANTS = [
  "info",
  "destructive",
  "success",
  "warning",
] as const;

export function CardGridCard<TData>({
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

  const allFieldColumns = fieldColumns.filter((c) => c.key !== titleKey);
  const badgeColumn = allFieldColumns.find((c) => !c.hideInPreset);
  const metaColumns = allFieldColumns.filter(
    (c) => c.key !== badgeColumn?.key && !c.hideInPreset,
  );

  const titleValue = titleColumn
    ? titleColumn.render
      ? titleColumn.render(row[titleColumn.key], row, index)
      : String(row[titleColumn.key] ?? "")
    : null;

  const displayIndex = String(index + 1).padStart(2, "0");
  const badgeVariant =
    NUMBER_BADGE_VARIANTS[index % NUMBER_BADGE_VARIANTS.length];

  return (
    <div className="group relative overflow-hidden rounded-3xl border border-border bg-card p-5 shadow-xs transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-md">
      <div
        className={cn(
          "pointer-events-none absolute right-0 top-0 h-24 w-24 -translate-y-6 translate-x-6 rounded-full blur-2xl transition-opacity group-hover:opacity-80",
          GLOW_TINTS[index % GLOW_TINTS.length],
        )}
      />

      <div className="relative flex min-w-0 items-center gap-3">
        <Badge
          variant={badgeVariant}
          className="h-12 w-12 shrink-0 justify-center rounded-2xl p-0 font-mono font-bold shadow-xs transition-transform group-hover:scale-105"
        >
          {displayIndex}
        </Badge>
        <div className="min-w-0">
          <h3 className="truncate text-sm font-bold text-foreground">
            {titleValue}
          </h3>
          {badgeColumn && (
            <Badge
              variant="secondary"
              className="mt-0.5 h-auto max-w-full truncate px-1.5 py-0 text-xs"
            >
              {badgeColumn.render
                ? badgeColumn.render(row[badgeColumn.key], row, index)
                : String(row[badgeColumn.key] ?? "")}
            </Badge>
          )}
        </div>
      </div>

      {metaColumns.length > 0 && (
        <div className="relative mt-4 flex flex-wrap items-center gap-1.5 border-t border-border/60 pt-3">
          {metaColumns.map((col) => {
            const Icon = col.icon;
            const value = col.render
              ? col.render(row[col.key], row, index)
              : String(row[col.key] ?? "");
            return (
              <Badge
                key={String(col.key)}
                variant="secondary"
                className="h-auto gap-1 rounded-lg px-2 py-1 text-[11px] font-medium"
              >
                {Icon && <Icon className="h-3 w-3 text-primary" />}
                {value}
              </Badge>
            );
          })}

          {actionColumns.length > 0 && (
            <div className="ml-auto flex items-center justify-end gap-2 pt-1">
              {actionColumns.map((col, cIdx) => {
                const actionNode = col.render(row, index, action);

                return (
                  <div
                    key={`card-action-${cIdx}`}
                    className="flex items-center justify-end"
                    onClick={(event) => event.stopPropagation()}
                  >
                    {actionNode}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {metaColumns.length === 0 && actionColumns.length > 0 && (
        <div className="relative mt-4 flex justify-end border-t border-border/60 pt-3">
          {actionColumns.map((col, cIdx) => {
            const actionNode = col.render(row, index, action);

            return (
              <div
                key={`card-action-${cIdx}`}
                className="flex items-center justify-end"
                onClick={(event) => event.stopPropagation()}
              >
                {actionNode}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
