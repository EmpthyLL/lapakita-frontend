import api from "@/lib/api";
import {
  BasePaginationQuery,
  PaginatedResponse,
  ResponseData,
} from "../schema/base";
import {
  Stall,
  StallResponse,
  StallSearchSchemaType,
} from "../schema/stall/get_stall";
import { StallDetail } from "../schema/stall/get_stall_detail";

export async function getStalls(
  params: Partial<StallSearchSchemaType>,
): Promise<PaginatedResponse<Stall>> {
  const response = await api.get<StallResponse>("/stalls", {
    params,
  });
  return response.data;
}

export async function getSimilarStalls(
  id: string,
  params?: BasePaginationQuery,
): Promise<PaginatedResponse<Stall>> {
  const response = await api.get<StallResponse>(`/stalls/${id}/similar`, {
    params,
  });
  return response.data;
}

export async function getStallById(id: string): Promise<StallDetail> {
  const response = await api.get<ResponseData<StallDetail>>(`/stalls/${id}`);
  console.log(response.data.data);
  return response.data.data;
}
