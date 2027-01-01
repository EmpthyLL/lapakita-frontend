import {
  basePaginationQuerySchema,
  PaginatedResponse,
} from "@/lib/data/schema/base";
import { z } from "zod";

export const getBusinessTypesQuerySchema = basePaginationQuerySchema.extend({
  search: z.string().optional(),
  group: z.string().optional(),
  lang: z.string().optional(),
});

export type GetBusinessTypesQuery = z.infer<typeof getBusinessTypesQuerySchema>;

export const getBusinessTypePresetsQuerySchema = getBusinessTypesQuerySchema;

export type GetBusinessTypePresetsQuery = z.infer<
  typeof getBusinessTypePresetsQuerySchema
>;

export interface BusinessTypeResponse {
  id: string;
  label: string;
  group_name: string;
}

export type BusinessTypeListResponse = PaginatedResponse<BusinessTypeResponse>;

export interface MinMaxRange {
  min: number;
  max: number;
}

export interface PermanencePresetGroup {
  permanence: string;
  estimated_range: Record<string, MinMaxRange>;
  deposit_range: Record<string, MinMaxRange>;
  property_types: string[];
  placement: string;
  size_range?: number[];
  floor_range?: number[];
  operating_hours?: number | null;
  operating_days?: number | null;
  event_duration_days?: number | null;
  facilities: string[];
  landmarks: string[];
}

export interface BusinessTypeWithPresetsResponse {
  id: string;
  label: string;
  group_name: string;
  permanence_presets: PermanencePresetGroup[];
}

export type BusinessTypePresetsResponse =
  PaginatedResponse<BusinessTypeWithPresetsResponse>;
