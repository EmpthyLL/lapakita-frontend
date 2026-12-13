"use client";

import { DataDisplay } from "@/components/common/long/data-display";
import { DataDisplayQuery } from "@/components/common/long/data-display/constant";
import { Button } from "@/components/ui/button";
import { getBusinesses } from "@/lib/data/api/business";
import {
  Business,
  ListBusinessQueryParams,
} from "@/lib/data/schema/business/list_business";
import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { BusinessForm } from "../component/form";
import { useBusinessColumns } from "./column";

export default function BusinessList() {
  const router = useRouter();
  const columns = useBusinessColumns();

  const queryConfig: DataDisplayQuery<Business, ListBusinessQueryParams> = {
    queryFn: getBusinesses,
    queryKey: (params) => ["businesses", params],
    searchKey: "search",
    searchPlaceholder: "Search businesses...",
    defaultParams: { page: 1 },
  };

  return (
    <div className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
      <DataDisplay
        query={queryConfig}
        rowKey="id"
        loadMode="pagination"
        showFilter
        showCount
        onRowClick={(row) => {
          router.push(`/dashboard/venture/businesses/${row.id}`);
        }}
        form={{
          type: "dialog",
          title: "Business Management",
          description: "Manage business data to enter business mode.",
          component: BusinessForm,
          size: "md",
        }}
        renderer={{
          variant: "table",
          columns,
        }}
        toolbarExtraAction={({ openCreate, isLoading }) => (
          <Button
            onClick={() => openCreate("dialog")}
            disabled={isLoading}
            size="sm"
            className="h-10 gap-1.5 rounded-xl px-3.5 text-xs"
          >
            <Plus className="h-4 w-4" /> Add Business
          </Button>
        )}
      />
    </div>
  );
}
