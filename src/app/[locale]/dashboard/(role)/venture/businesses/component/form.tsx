"use client";

import {
  DocumentFileItem,
  DocumentInput,
} from "@/components/common/input/DocumentInput";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/common/input/FormField";
import { Autocomplete } from "@/components/common/long/autocomplete";
import { SurfaceComponentProps } from "@/components/common/SurfaceRenderer";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { createBusiness, updateBusiness } from "@/lib/data/api/business";
import { getBusinessTypes } from "@/lib/data/api/business_type";
import {
  createBusinessSchema,
  CreateBusinessValues,
} from "@/lib/data/schema/business/create_business";
import { Business } from "@/lib/data/schema/business/list_business";
import {
  BusinessType,
  GetBusinessTypesQuery,
} from "@/lib/data/schema/master/business_type";
import { handleError } from "@/lib/error";
import { showToast } from "@/lib/toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";

function toDocumentItem(src?: string | null): DocumentFileItem | null {
  if (!src) return null;
  const isDataUrl = src.startsWith("data:");
  const mimeMatch = isDataUrl ? src.match(/^data:([^;]+);base64,/) : null;
  return {
    name: "business-logo",
    size: 0,
    type: mimeMatch?.[1] || "image/*",
    base64: src,
  };
}

export function BusinessForm({
  row,
  mode,
  close,
}: SurfaceComponentProps<Business>) {
  const queryClient = useQueryClient();
  const isEdit = mode === "edit";

  const form = useForm<CreateBusinessValues>({
    resolver: zodResolver(createBusinessSchema),
    defaultValues: {
      business_type_id: "",
      name: row?.name ?? "",
      logo_url: row?.logo_url ?? null,
    },
  });

  const mutation = useMutation({
    mutationFn: async (values: CreateBusinessValues) => {
      const payload: CreateBusinessValues = {
        business_type_id: values.business_type_id,
        name: values.name,
        logo_url: values.logo_url?.trim() ? values.logo_url.trim() : null,
      };

      if (isEdit && row) {
        await updateBusiness(row.id, payload);
      } else {
        await createBusiness(payload);
      }
    },
    onSuccess: () => {
      showToast.success(
        isEdit
          ? "Business updated successfully"
          : "Business created successfully",
      );
      queryClient.invalidateQueries({ queryKey: ["businesses"] });
      close();
    },
    onError: handleError,
  });

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit((values) => mutation.mutate(values))}
        className="space-y-4 p-2"
      >
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Business Name</FormLabel>
              <FormControl>
                <Input placeholder="Enter business name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="business_type_id"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Business Type</FormLabel>
              <FormControl>
                <Autocomplete<BusinessType, GetBusinessTypesQuery>
                  value={field.value}
                  onSelect={(val) => field.onChange(String(val))}
                  asyncConfig={{
                    queryFn: getBusinessTypes,
                    queryKey: ["business-types"],
                    searchKey: "search",
                  }}
                  valueKey="id"
                  labelKey="label"
                  groupKey="group_name"
                  placeholder="Cari atau pilih business type..."
                  emptyText="Business type tidak ditemukan."
                  showClearButton
                  size="md"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="logo_url"
          render={({ field, fieldState }) => (
            <FormItem>
              <FormLabel>Business Logo (Optional)</FormLabel>
              <FormControl>
                <DocumentInput
                  multiple={false}
                  accept="image/*"
                  hasError={Boolean(fieldState.error)}
                  value={toDocumentItem(field.value)}
                  onChange={(doc) => {
                    if (doc && !Array.isArray(doc)) {
                      field.onChange(doc.base64);
                    } else {
                      field.onChange("");
                    }
                  }}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <DialogFooter className="flex gap-2 border-t border-border pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={close}
            className="rounded-xl"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            isLoading={mutation.isPending}
            className="rounded-xl"
          >
            {isEdit ? "Save Changes" : "Create Business"}
          </Button>
        </DialogFooter>
      </form>
    </Form>
  );
}
