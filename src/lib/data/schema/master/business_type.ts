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

export type BusinessType = BusinessTypeResponse;

export type BusinessTypeListResponse = PaginatedResponse<BusinessTypeResponse>;

export interface ValuationRange {
  min: number;
  mid: number;
  max: number;
}

export interface PresetItem {
  key: string;
  label: string;
  calculation_mode: string;
  min_distance_km?: number;
  max_distance_km?: number;
  range: ValuationRange;
}

export interface PermanencePresetGroup {
  permanence: string;
  multiplier: ValuationRange;
  deposit_rate: ValuationRange;
  estimated_range: ValuationRange;
  property_types: PresetItem[];
  placements: PresetItem[];
  floor_rate?: PresetItem;
  size_rate?: PresetItem;
  operating_hours?: PresetItem[];
  operating_days?: PresetItem;
  event_durations?: PresetItem[];
  cycle_multipliers: PresetItem[];
  facilities: PresetItem[];
  landmarks: PresetItem[];
}

export interface BusinessTypeWithPresetsResponse {
  id: string;
  label: string;
  group_name: string;
  permanence_presets: PermanencePresetGroup[];
}

export type BusinessTypePresetsResponse =
  PaginatedResponse<BusinessTypeWithPresetsResponse>;
