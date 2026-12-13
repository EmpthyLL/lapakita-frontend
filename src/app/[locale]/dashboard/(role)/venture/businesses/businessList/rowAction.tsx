"use client";

import { DataDisplayActionProps } from "@/components/common/long/data-display/constant";
import { Button } from "@/components/ui/button";
import { deleteBusiness } from "@/lib/data/api/business";
import { Business } from "@/lib/data/schema/business/list_business";
import { handleError } from "@/lib/error";
import { showToast } from "@/lib/toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Pencil, Trash2 } from "lucide-react";

export function BusinessRowActions({
  row,
  action,
}: DataDisplayActionProps<Business>) {
  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: async () => {
      await deleteBusiness(row.id);
    },
    onSuccess: () => {
      showToast.success("Business deleted successfully");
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
        variant="ghost"
        size="icon-sm"
        title="Edit Business"
        onClick={() => action.openEdit("dialog")}
        className="h-8 w-8 rounded-xl text-muted-foreground hover:bg-primary/10 hover:text-primary"
      >
        <Pencil className="size-4" />
      </Button>

      <Button
        variant="destructive"
        size="icon-sm"
        title="Delete Business"
        isLoading={deleteMutation.isPending}
        onClick={() => {
          action.openDelete(() => deleteMutation.mutate(), row.name);
        }}
        className="h-8 w-8 rounded-xl"
      >
        <Trash2 className="size-4" />
      </Button>
    </div>
  );
}
