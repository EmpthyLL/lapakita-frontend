import { PAYOUT_PROVIDERS } from "@/app/[locale]/dashboard/wallet/payment-methods/component/config";
import api from "@/lib/api";
import {
  GetPaymentMethodsResponse,
  PaymentMethodItem,
  PaymentMethodQueryParams,
  PaymentMethodValues,
} from "../schema/wallet/payment_method";

export async function getPaymentMethods(
  params?: PaymentMethodQueryParams,
): Promise<GetPaymentMethodsResponse> {
  const response = await api.get<GetPaymentMethodsResponse>("/payment-method", {
    params,
  });

  const mappedData = response.data.data.map((item: PaymentMethodItem) => {
    const logoUrl =
      PAYOUT_PROVIDERS[item.payout_type].find(
        (provider) => provider.value === item.provider_code,
      )?.icon || "";

    return {
      ...item,
      logo_url: logoUrl,
    };
  });

  return {
    ...response.data,
    data: mappedData,
  };
}

export async function createPaymentMethod(
  payload: PaymentMethodValues,
): Promise<void> {
  await api.post("/payment-method", payload);
}

export async function deletePaymentMethod(id: string): Promise<void> {
  await api.delete(`/payment-method/${id}`);
}

export async function setPrimaryPaymentMethod(id: string): Promise<void> {
  await api.put(`/payment-method/${id}/primary`);
}
