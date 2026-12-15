"use client";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/common/input/FormField";
import { OptionIcon } from "@/components/common/input/OptionIcon";
import { Autocomplete } from "@/components/common/long/autocomplete";
import { SurfaceComponentProps } from "@/components/common/SurfaceRenderer";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { addBusinessFront, updateBusinessFront } from "@/lib/data/api/business";
import {
  addBusinessFrontSchema,
  AddBusinessFrontValues,
  BusinessFrontResponse,
  UpdateBusinessFrontValues,
} from "@/lib/data/schema/business/business_front";
import { handleError } from "@/lib/error";
import { showToast } from "@/lib/toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { BUSINESS_FRONT_PLATFORMS, PlatformMeta } from "./config";

export function BusinessFrontForm({
  row,
  mode,
  close,
}: SurfaceComponentProps<BusinessFrontResponse>) {
  const params = useParams<{ id: string }>();
  const businessId = row?.business_id ?? params.id;
  const queryClient = useQueryClient();
  const isEdit = mode === "edit";

  const form = useForm<AddBusinessFrontValues>({
    resolver: zodResolver(addBusinessFrontSchema),
    defaultValues: {
      platform:
        (row?.platform as AddBusinessFrontValues["platform"]) ??
        "offline_stall",
      store_name: row?.store_name ?? "",
      store_url: row?.store_url ?? "",
      is_active: row?.is_active ?? true,
    },
  });

  const mutation = useMutation({
    mutationFn: async (values: AddBusinessFrontValues) => {
      const normalizedUrl = values.store_url?.trim()
        ? values.store_url.trim()
        : null;

      if (isEdit && row) {
        const updatePayload: UpdateBusinessFrontValues = {
          platform: values.platform,
          store_name: values.store_name.trim(),
          store_url: normalizedUrl ?? undefined,
          is_active: values.is_active ?? true,
        };
        await updateBusinessFront(row.id, updatePayload);
      } else {
        await addBusinessFront(businessId, {
          ...values,
          store_name: values.store_name.trim(),
          store_url: normalizedUrl,
          is_active: values.is_active ?? true,
        });
      }
    },
    onSuccess: () => {
      showToast.success(
        isEdit ? "Front updated successfully" : "Front added successfully",
      );
      queryClient.invalidateQueries({
        queryKey: ["business-fronts", businessId],
      });
      queryClient.invalidateQueries({
        queryKey: ["business-detail", businessId],
      });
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
          name="platform"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Platform</FormLabel>
              <FormControl>
                <Autocomplete<PlatformMeta>
                  options={[...BUSINESS_FRONT_PLATFORMS]}
                  value={field.value}
                  onSelect={(val) => field.onChange(String(val))}
                  valueKey="value"
                  labelKey="label"
                  searchKey="label"
                  groupKey="group"
                  iconKey="logo"
                  placeholder="Select platform..."
                  emptyText="No platforms found."
                  size="md"
                  renderConfig={{
                    item: (option) => (
                      <div className="flex min-w-0 items-center gap-2">
                        <OptionIcon
                          icon={option.logo}
                          size={30}
                          alt={option.label}
                          className="shrink-0 text-primary"
                        />
                        <span className="truncate text-sm font-semibold text-foreground">
                          {option.label}
                        </span>
                      </div>
                    ),
                  }}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="store_name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Store / Channel Name</FormLabel>
              <FormControl>
                <Input
                  placeholder="Example: Toko Utama / Shopee Official"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="store_url"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Store URL (Optional)</FormLabel>
              <FormControl>
                <Input
                  placeholder="https://shopee.co.id/toko-anda"
                  {...field}
                  value={field.value ?? ""}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="is_active"
          render={({ field }) => (
            <div className="flex w-full items-center justify-between gap-4 rounded-xl border border-border bg-secondary/20 px-3.5 py-2.5">
              <div className="min-w-0 flex-1 space-y-0.5">
                <p className="text-xs font-semibold text-foreground">
                  Active Status
                </p>
                <p className="text-[11px] leading-snug text-muted-foreground">
                  Front is in active state and stock &amp; order can be managed.
                </p>
              </div>
              <div className="shrink-0">
                <Switch
                  checked={Boolean(field.value)}
                  onCheckedChange={field.onChange}
                  style={{ width: 44, height: 24 }}
                />
              </div>
            </div>
          )}
        />

        <DialogFooter className="flex gap-2 border-t border-border pt-4">
          <Button
            type="button"
            variant="default" mode="outline"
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
            {isEdit ? "Save Changes" : "Add Front"}
          </Button>
        </DialogFooter>
      </form>
    </Form>
  );
}
