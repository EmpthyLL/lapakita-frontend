import api from "@/lib/api";
import { PaginatedResponse } from "@/lib/data/schema/base";
import {
  BusinessTypeListResponse,
  BusinessTypePresetsResponse,
  BusinessTypeResponse,
  BusinessTypeWithPresetsResponse,
  GetBusinessTypePresetsQuery,
  GetBusinessTypesQuery,
} from "@/lib/data/schema/master/business_type";

export async function getBusinessTypes(
  params: GetBusinessTypesQuery,
): Promise<PaginatedResponse<BusinessTypeResponse>> {
  const res = await api.get<BusinessTypeListResponse>("/business-types", {
    params,
  });
  return res.data;
}

export async function getBusinessTypePresets(
  params: GetBusinessTypePresetsQuery,
): Promise<PaginatedResponse<BusinessTypeWithPresetsResponse>> {
  const res = await api.get<BusinessTypePresetsResponse>(
    "/business-types/presets",
    {
      params,
    },
  );
  return res.data;
}
