"use client";

import { DataDisplayActionProps } from "@/components/common/long/data-display/constant";
import { Button } from "@/components/ui/button";
import { deleteBusinessFront } from "@/lib/data/api/business";
import { BusinessFrontResponse } from "@/lib/data/schema/business/business_front";
import { handleError } from "@/lib/error";
import { showToast } from "@/lib/toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Pencil, Trash2 } from "lucide-react";

export function BusinessFrontRowActions({
  row,
  action,
}: DataDisplayActionProps<BusinessFrontResponse>) {
  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: async () => {
      await deleteBusinessFront(row.id);
    },
    onSuccess: () => {
      showToast.success("Front deleted successfully");
      queryClient.invalidateQueries({
        queryKey: ["business-fronts", row.business_id],
      });
      queryClient.invalidateQueries({
        queryKey: ["business-detail", row.business_id],
      });
      queryClient.invalidateQueries({ queryKey: ["businesses"] });
    },
    onError: handleError,
  });

  return (
    <div
      className="flex items-center justify-end gap-1"
      onClick={(e) => e.stopPropagation()}
    >
      <Button
        variant="default" mode="ghost"
        size="icon-sm"
        title="Edit Front"
        onClick={() => action.openEdit("dialog")}
        className="h-8 w-8 rounded-xl text-muted-foreground hover:bg-primary/10 hover:text-primary"
      >
        <Pencil className="size-4" />
      </Button>

      <Button
        variant="destructive"
        size="icon-sm"
        title="Delete Front"
        isLoading={deleteMutation.isPending}
        onClick={() => {
          action.openDelete(() => deleteMutation.mutate(), row.store_name);
        }}
        className="h-8 w-8 rounded-xl"
      >
        <Trash2 className="size-4" />
      </Button>
    </div>
  );
}
