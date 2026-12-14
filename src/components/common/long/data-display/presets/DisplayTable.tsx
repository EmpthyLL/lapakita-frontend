"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";
import { Fragment } from "react";
import {
  SurfaceDetail,
  SurfaceForm,
  SurfaceType,
} from "../../../SurfaceRenderer";
import { ColumnConfig, DataDisplayActionContext } from "../constant";
import { EmptyState, RowIndexBadge, SkeletonRows } from "../TableStates";

interface DisplayTableProps<TData> {
  columns: ColumnConfig<TData>;
  rows: TData[];
  rowKey: keyof TData;
  isLoading: boolean;
  isRefetching: boolean;
  emptyText?: string;
  detailIsExpandable: boolean;
  formIsExpandable: boolean;
  detail?: SurfaceDetail<TData>;
  form?: SurfaceForm<TData>;
  activeDetail: {
    row?: TData;
    index?: number;
    type: SurfaceType;
  } | null;
  activeForm: {
    kind: "create" | "edit";
    row?: TData;
    index?: number;
    type: SurfaceType;
    close: () => void;
  } | null;
  onRowClick?: (
    row: TData,
    index: number,
    action: DataDisplayActionContext<TData>,
  ) => void;
  getActionContext: (
    row: TData,
    index: number,
  ) => DataDisplayActionContext<TData>;
  openDetailExpandable: (row: TData, index: number) => void;
}

export function DisplayTable<TData>({
  columns,
  rows,
  rowKey,
  isLoading,
  isRefetching,
  emptyText,
  detailIsExpandable,
  formIsExpandable,
  detail,
  form,
  activeDetail,
  activeForm,
  onRowClick,
  getActionContext,
  openDetailExpandable,
}: DisplayTableProps<TData>) {
  const fieldColumns = columns.fields ?? [];
  const actionColumns = columns.actions ?? [];
  const totalColumnCount = fieldColumns.length + actionColumns.length + 1; // ditambah kolom checkbox/index

  return (
    <div className="overflow-hidden md:rounded-2xl md:border md:border-border md:shadow-sm">
      <Table
        className="block md:table"
        containerClassName="overflow-x-hidden md:overflow-x-auto"
      >
        <TableHeader className="hidden md:table-header-group">
          <TableRow className="border-b border-primary/15 bg-primary/5 hover:bg-primary/5">
            <TableHead className="w-10" />
            {fieldColumns.map((fieldCol) => {
              const Icon = fieldCol.icon;
              return (
                <TableHead
                  key={String(fieldCol.key)}
                  className={cn(
                    "text-xs font-semibold tracking-wide text-primary/80",
                    fieldCol.className,
                  )}
                >
                  <span className="flex items-center gap-1.5">
                    {Icon && <Icon className="h-3 w-3 text-primary" />}
                    {fieldCol.header}
                  </span>
                </TableHead>
              );
            })}

            {actionColumns.map((actionCol, idx) => (
              <TableHead
                key={`action-head-${idx}`}
                className={cn(
                  "w-24 text-right text-xs font-semibold tracking-wide text-primary/80",
                  actionCol.className,
                )}
              >
                <span className="flex items-center justify-end gap-1.5">
                  {actionCol.icon && <actionCol.icon className="h-3 w-3" />}
                  {actionCol.header ?? "Actions"}
                </span>
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>

        <TableBody
          className={cn(
            "block md:table-row-group",
            isRefetching && "opacity-60 transition-opacity",
          )}
        >
          {isLoading ? (
            <SkeletonRows columnCount={totalColumnCount} />
          ) : rows.length === 0 ? (
            <EmptyState columnCount={totalColumnCount} text={emptyText} />
          ) : (
            rows.map((row, index) => {
              const rowActionCtx = getActionContext(row, index);
              const isDetailExpanded =
                detailIsExpandable &&
                activeDetail?.row === row &&
                activeDetail.type === "expandable";
              const isFormExpanded =
                formIsExpandable &&
                activeForm?.row === row &&
                activeForm.type === "expandable";
              return (
                <Fragment key={String(row[rowKey])}>
                  <TableRow
                    className={cn(
                      "block border-b border-border/60 transition-colors md:mb-0 md:table-row md:border-x-0 md:border-t-0",
                      "hover:bg-muted/30 md:hover:border-l-primary md:hover:bg-primary/4",
                      onRowClick && "cursor-pointer",
                      index % 2 === 1 && "md:bg-secondary/20",
                    )}
                    onClick={() => onRowClick?.(row, index, rowActionCtx)}
                    onKeyDown={(event) => {
                      if (
                        event.target === event.currentTarget &&
                        (event.key === "Enter" || event.key === " ")
                      ) {
                        event.preventDefault();
                        onRowClick?.(row, index, rowActionCtx);
                      }
                    }}
                    tabIndex={onRowClick ? 0 : undefined}
                    role={onRowClick ? "button" : undefined}
                  >
                    <TableCell className="hidden w-10 md:table-cell">
                      <div className="flex items-center gap-1">
                        {detailIsExpandable && (
                          <button
                            type="button"
                            aria-label="Toggle details"
                            className="rounded p-1 text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                            onClick={(event) => {
                              event.stopPropagation();
                              openDetailExpandable(row, index);
                            }}
                          >
                            <ChevronRight
                              className={cn(
                                "h-4 w-4 transition-transform duration-300",
                                isDetailExpanded && "rotate-90",
                              )}
                            />
                          </button>
                        )}
                        <RowIndexBadge index={index} />
                      </div>
                    </TableCell>

                    {fieldColumns.map((fieldCol, fieldIndex) => {
                      const val = row[fieldCol.key];
                      const Icon = fieldCol.icon;
                      return (
                        <TableCell
                          key={String(fieldCol.key)}
                          className={cn(
                            "flex min-w-0 items-center justify-between gap-3 whitespace-normal border-b border-border/60 px-3 py-2 last:border-b-0 md:table-cell md:border-b-0 md:px-2 md:py-2 md:whitespace-nowrap",
                            fieldCol.className,
                            fieldIndex === 0 && "relative",
                            "pl-9 md:pl-2",
                          )}
                          onClick={(event) =>
                            fieldCol.onCellClick?.(event, row, index)
                          }
                        >
                          {fieldIndex === 0 && (
                            <span className="absolute left-2 top-1/2 -translate-y-1/2 md:hidden">
                              <RowIndexBadge index={index} />
                            </span>
                          )}
                          <span className="flex min-w-0 flex-1 items-center gap-1.5 text-xs font-medium text-muted-foreground md:hidden">
                            {Icon && (
                              <Icon className="size-3.5 shrink-0 text-primary" />
                            )}
                            {fieldCol.header}
                          </span>
                          <span className="min-w-0 max-w-[65%] text-right md:max-w-none md:text-left">
                            {fieldCol.render
                              ? fieldCol.render(val, row, index)
                              : String(val ?? "")}
                          </span>
                        </TableCell>
                      );
                    })}

                    {actionColumns.map((actionCol, colIdx) => {
                      const Icon = actionCol.icon;
                      return (
                        <TableCell
                          key={`action-cell-${colIdx}`}
                          className={cn(
                            "flex items-center justify-between gap-3 border-t border-border/60 px-3 py-1.5 whitespace-normal md:table-cell md:border-t-0 md:px-2 md:py-2 md:whitespace-nowrap",
                            "md:w-24 md:text-right",
                            actionCol.className,
                            "w-full pl-9 md:w-24 md:pl-2",
                            !fieldColumns.length &&
                              colIdx === 0 &&
                              "relative",
                          )}
                          onClick={(event) => event.stopPropagation()}
                        >
                          {!fieldColumns.length && colIdx === 0 && (
                            <span className="absolute left-2 top-1/2 -translate-y-1/2 md:hidden">
                              <RowIndexBadge index={index} />
                            </span>
                          )}
                          <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground md:hidden">
                            {Icon && (
                              <Icon className="size-3.5 shrink-0 text-primary" />
                            )}
                            {actionCol.header ?? "Actions"}
                          </span>
                          <div className="flex min-w-0 flex-1 justify-end">
                            {actionCol.render(row, index, rowActionCtx)}
                          </div>
                        </TableCell>
                      );
                    })}
                  </TableRow>

                  {detailIsExpandable && detail && detail.component && (
                    <TableRow
                      key={`${String(row[rowKey])}-detail`}
                      className="block md:table-row"
                    >
                      <TableCell
                        colSpan={totalColumnCount}
                        className="block md:table-cell"
                      >
                        <div
                          className={cn(
                            "grid transition-[grid-template-rows] duration-300 ease-out",
                            isDetailExpanded
                              ? "grid-rows-[1fr]"
                              : "grid-rows-[0fr]",
                          )}
                        >
                          <div className="min-h-0 overflow-hidden">
                            <div className="border-t border-border/60 py-3">
                              {detail.component({
                                row,
                                index,
                                mode: "view",
                                close: () => openDetailExpandable(row, index),
                              })}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                    </TableRow>
                  )}

                  {formIsExpandable && form && (
                    <TableRow
                      key={`${String(row[rowKey])}-form`}
                      className="block md:table-row"
                    >
                      <TableCell
                        colSpan={totalColumnCount}
                        className="block md:table-cell"
                      >
                        <div
                          className={cn(
                            "grid transition-[grid-template-rows] duration-300 ease-out",
                            isFormExpanded
                              ? "grid-rows-[1fr]"
                              : "grid-rows-[0fr]",
                          )}
                        >
                          <div className="min-h-0 overflow-hidden">
                            <div className="border-t border-border/60 py-3">
                              {form.component({
                                row: activeForm?.row,
                                index: activeForm?.index,
                                mode: activeForm?.kind ?? "edit",
                                close: activeForm?.close ?? (() => {}),
                              })}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                    </TableRow>
                  )}
                </Fragment>
              );
            })
          )}
        </TableBody>
      </Table>
    </div>
  );
}
