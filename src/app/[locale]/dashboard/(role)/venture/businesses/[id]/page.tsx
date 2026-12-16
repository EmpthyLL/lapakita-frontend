/* eslint-disable @next/next/no-img-element */
"use client";

import DialogWrapper from "@/components/common/DialogWrapper";
import { DataDisplay } from "@/components/common/long/data-display";
import { DataDisplayQuery } from "@/components/common/long/data-display/constant";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { getBusinessDetail, getBusinessFronts } from "@/lib/data/api/business";
import {
  BusinessFrontResponse,
  GetBusinessFrontsQueryParams,
} from "@/lib/data/schema/business/business_front";
import { Business } from "@/lib/data/schema/business/list_business";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  AlertTriangle,
  Building2,
  Calendar,
  Clock,
  PackageX,
  Pencil,
  Plus,
  Receipt,
  ShoppingBag,
  Store,
  Truck,
  Users,
  Wallet,
} from "lucide-react";
import { useParams } from "next/navigation";
import { useMemo, useState } from "react";
import { BusinessForm } from "../../businesses/component/form";
import { useBusinessFrontColumns } from "./component/frontColumn";
import { BusinessFrontForm } from "./component/frontForm";

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function formatDate(dateStr?: string | null) {
  if (!dateStr) return "-";
  try {
    return new Date(dateStr).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
}

export default function BusinessDetailOverviewPage() {
  const params = useParams<{ id: string }>();
  const businessId = params.id;
  const frontColumns = useBusinessFrontColumns();
  const queryClient = useQueryClient();
  const [editOpen, setEditOpen] = useState(false);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["business-detail", businessId],
    queryFn: () => getBusinessDetail(businessId),
    enabled: Boolean(businessId),
  });

  const frontQueryConfig: DataDisplayQuery<
    BusinessFrontResponse,
    GetBusinessFrontsQueryParams
  > = useMemo(
    () => ({
      queryFn: (queryParams) => getBusinessFronts(businessId, queryParams),
      queryKey: (queryParams) => ["business-fronts", businessId, queryParams],
      searchKey: "search",
      searchPlaceholder: "Cari nama front / store...",
      defaultParams: { page: 1, limit: 5 },
    }),
    [businessId],
  );

  if (isLoading) {
    return (
      <div className="mx-auto max-w-6xl space-y-6 pb-12">
        <Skeleton className="h-32 w-full rounded-3xl" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Skeleton className="h-24 rounded-2xl" />
          <Skeleton className="h-24 rounded-2xl" />
          <Skeleton className="h-24 rounded-2xl" />
          <Skeleton className="h-24 rounded-2xl" />
        </div>
        <Skeleton className="h-72 w-full rounded-3xl" />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="mx-auto max-w-6xl rounded-3xl border border-border bg-card p-8 text-center">
        <p className="text-sm font-semibold text-destructive">
          Gagal memuat detail bisnis.
        </p>
      </div>
    );
  }

  const { profile, overview } = data;

  const hasActionableAlerts =
    overview.low_stock_count > 0 ||
    overview.out_of_stock_count > 0 ||
    overview.expired_stock_count > 0 ||
    overview.expiring_soon_stock_count > 0 ||
    overview.low_stocks.length > 0 ||
    overview.expiring_stocks.length > 0 ||
    overview.pending_orders.length > 0;

  const businessRow: Business = {
    id: profile.id,
    name: profile.name,
    logo_url: profile.logo_url,
    business_type_name: profile.business_type_name,
    business_type_id: profile.business_type_id,
    fronts: [],
    total_fronts: profile.total_fronts,
    created_at: profile.created_at,
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-12">
      {/* 1. PROFILE SECTION */}
      <section className="relative overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
        <div className="pointer-events-none absolute top-0 right-0 h-36 w-36 translate-x-8 -translate-y-8 rounded-full bg-gradient-brand opacity-10 blur-2xl" />
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-4">
            {profile.logo_url ? (
              <img
                src={profile.logo_url}
                alt={profile.name}
                className="h-16 w-16 shrink-0 rounded-2xl border border-border bg-muted/40 object-cover"
              />
            ) : (
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Building2 className="h-8 w-8" />
              </div>
            )}

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="truncate font-heading text-xl font-bold text-foreground sm:text-2xl">
                  {profile.name}
                </h1>
                <Badge
                  variant="primary"
                  className="h-auto rounded-md px-2.5 py-0.5 text-xs font-semibold"
                >
                  {profile.business_type_name}
                </Badge>
              </div>
              <div className="mt-1.5 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Store className="h-3.5 w-3.5 text-primary" />
                  {profile.active_fronts} / {profile.total_fronts} Active Fronts
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <Calendar className="h-3.5 w-3.5" />
                  Since {formatDate(profile.created_at)}
                </span>
              </div>
            </div>
          </div>

          <div className="shrink-0">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setEditOpen(true)}
              className="h-9 gap-1.5 rounded-xl px-3.5 text-xs"
            >
              <Pencil className="h-3.5 w-3.5" />
              Edit
            </Button>
          </div>
        </div>
      </section>

      <DialogWrapper
        open={editOpen}
        onOpenChange={(nextOpen) => {
          setEditOpen(nextOpen);
          if (!nextOpen) {
            queryClient.invalidateQueries({
              queryKey: ["business-detail", businessId],
            });
          }
        }}
        title="Edit Business"
        desc="Update your business information."
        size="md"
      >
        <BusinessForm
          row={businessRow}
          mode="edit"
          close={() => {
            setEditOpen(false);
            queryClient.invalidateQueries({
              queryKey: ["business-detail", businessId],
            });
          }}
        />
      </DialogWrapper>

      {/* 2. ACTIONABLE WARNING CARDS */}
      {hasActionableAlerts && (
        <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {(overview.low_stock_count > 0 ||
            overview.out_of_stock_count > 0 ||
            overview.low_stocks.length > 0) && (
            <div className="rounded-2xl border border-warning/40 bg-warning/10 p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-warning">
                  <PackageX className="h-4 w-4 shrink-0" />
                  <h2 className="text-xs font-bold tracking-wide uppercase">
                    Low &amp; Empty Stock Alert
                  </h2>
                </div>
                <Badge
                  variant="warning"
                  className="h-auto px-2 py-0.5 font-mono text-[11px]"
                >
                  {overview.low_stock_count} Low · {overview.out_of_stock_count}{" "}
                  Empty
                </Badge>
              </div>
              {overview.low_stocks.length > 0 && (
                <ul className="mt-3 space-y-1.5 text-xs">
                  {overview.low_stocks.slice(0, 4).map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-2 rounded-lg bg-card/80 px-2.5 py-1.5"
                    >
                      <span className="truncate font-medium text-foreground">
                        {item.name}
                        {item.front_name ? ` · ${item.front_name}` : ""}
                      </span>
                      <span className="shrink-0 font-mono font-semibold text-warning">
                        {item.current_quantity}/{item.low_stock_threshold}{" "}
                        {item.unit}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {(overview.expiring_soon_stock_count > 0 ||
            overview.expired_stock_count > 0 ||
            overview.expiring_stocks.length > 0) && (
            <div className="rounded-2xl border border-destructive/40 bg-destructive/10 p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-destructive">
                  <Clock className="h-4 w-4 shrink-0" />
                  <h2 className="text-xs font-bold tracking-wide uppercase">
                    Expiry Warning
                  </h2>
                </div>
                <Badge
                  variant="destructive"
                  className="h-auto px-2 py-0.5 font-mono text-[11px]"
                >
                  {overview.expired_stock_count} Exp ·{" "}
                  {overview.expiring_soon_stock_count} Soon
                </Badge>
              </div>
              {overview.expiring_stocks.length > 0 && (
                <ul className="mt-3 space-y-1.5 text-xs">
                  {overview.expiring_stocks.slice(0, 4).map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-2 rounded-lg bg-card/80 px-2.5 py-1.5"
                    >
                      <span className="truncate font-medium text-foreground">
                        {item.name}
                      </span>
                      <span className="shrink-0 font-mono font-semibold text-destructive">
                        {item.days_until_expiry !== null &&
                        item.days_until_expiry !== undefined
                          ? item.days_until_expiry <= 0
                            ? "Expired"
                            : `${item.days_until_expiry}d left`
                          : formatDate(item.nearest_shelf_life_date)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {(overview.pending_orders.length > 0 ||
            overview.active_supplier_orders > 0) && (
            <div className="rounded-2xl border border-info/40 bg-info/10 p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-info">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  <h2 className="text-xs font-bold tracking-wide uppercase">
                    Pending Supplier Orders
                  </h2>
                </div>
                <Badge
                  variant="info"
                  className="h-auto px-2 py-0.5 font-mono text-[11px]"
                >
                  {overview.pending_orders.length} Pending
                </Badge>
              </div>
              {overview.pending_orders.length > 0 && (
                <ul className="mt-3 space-y-1.5 text-xs">
                  {overview.pending_orders.slice(0, 4).map((ord) => (
                    <li
                      key={ord.id}
                      className="flex items-center justify-between gap-2 rounded-lg bg-card/80 px-2.5 py-1.5"
                    >
                      <span className="truncate font-mono font-medium text-foreground">
                        {ord.order_number}
                      </span>
                      <span className="shrink-0 font-mono font-semibold text-foreground">
                        {formatCurrency(ord.total_amount)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </section>
      )}

      {/* 3. OVERVIEW METRICS SECTION */}
      <section className="space-y-4">
        <h2 className="text-xs font-bold tracking-wide text-muted-foreground uppercase">
          Business Overview
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-border bg-card p-4 shadow-xs">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Today Revenue</span>
              <Wallet className="h-4 w-4 text-primary" />
            </div>
            <p className="mt-2 text-lg font-bold text-foreground">
              {formatCurrency(overview.today_revenue)}
            </p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              Total: {formatCurrency(overview.total_revenue)}
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-4 shadow-xs">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Today Transactions</span>
              <Receipt className="h-4 w-4 text-primary" />
            </div>
            <p className="mt-2 text-lg font-bold text-foreground">
              {overview.today_transactions}
            </p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              Total: {overview.total_transactions} transactions
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-4 shadow-xs">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Products &amp; Stocks</span>
              <ShoppingBag className="h-4 w-4 text-primary" />
            </div>
            <p className="mt-2 text-lg font-bold text-foreground">
              {overview.total_products} Products
            </p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              {overview.total_stocks} stocks · {overview.total_categories}{" "}
              categories
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-4 shadow-xs">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Team &amp; Supplier Orders</span>
              <Users className="h-4 w-4 text-primary" />
            </div>
            <p className="mt-2 text-lg font-bold text-foreground">
              {overview.active_staff} / {overview.total_staff} Active Staff
            </p>
            <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-muted-foreground">
              <Truck className="h-3 w-3" />
              {overview.active_supplier_orders} active supplier orders
            </p>
          </div>
        </div>
      </section>

      {/* 4. BUSINESS FRONTS TABLE (LOADMORE) */}
      <section className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
        <div className="mb-4">
          <h2 className="font-heading text-base font-bold text-foreground">
            Business Fronts
          </h2>
          <p className="text-xs text-muted-foreground">
            Manage your business fronts (stores, outlets, or channels) and their
            details.
          </p>
        </div>

        <DataDisplay
          query={frontQueryConfig}
          rowKey="id"
          loadMode="load-more"
          showFilter
          showCount
          form={{
            type: "dialog",
            title: "Business Front",
            description: "Tambah atau perbarui front channel bisnis.",
            component: BusinessFrontForm,
            size: "md",
          }}
          renderer={{
            variant: "table",
            columns: frontColumns,
          }}
          toolbarExtraAction={({ openCreate, isLoading }) => (
            <Button
              onClick={() => openCreate("dialog")}
              disabled={isLoading}
              size="sm"
              className="h-10 gap-1.5 rounded-xl px-3.5 text-xs"
            >
              <Plus className="h-4 w-4" /> Add Front
            </Button>
          )}
        />
      </section>
    </div>
  );
}
