import { ResponseData } from "../base";

export interface BusinessProfileResponse {
  id: string;
  name: string;
  logo_url?: string | null;
  business_type_id: string;
  business_type_name: string;
  total_fronts: number;
  active_fronts: number;
  created_at: string;
  updated_at: string;
}

export interface OverviewStockItem {
  id: string;
  name: string;
  sku?: string | null;
  unit: string;
  current_quantity: number;
  low_stock_threshold: number;
  front_name?: string | null;
  nearest_shelf_life_date?: string | null;
  days_until_expiry?: number | null;
}

export interface OverviewPendingOrderItem {
  id: string;
  order_number: string;
  status: string;
  shipping_status: string;
  total_amount: number;
  created_at: string;
}

export interface BusinessOverviewMetrics {
  // Ringkasan Angka (Counts & Financials)
  total_products: number;
  total_categories: number;
  total_stocks: number;
  low_stock_count: number;
  out_of_stock_count: number;
  expired_stock_count: number;
  expiring_soon_stock_count: number;
  total_transactions: number;
  today_transactions: number;
  today_revenue: number;
  total_revenue: number;
  total_staff: number;
  active_staff: number;
  active_supplier_orders: number;

  // Detail List Ringkas (Hanya item pending / butuh aksi)
  low_stocks: OverviewStockItem[];
  expiring_stocks: OverviewStockItem[];
  pending_orders: OverviewPendingOrderItem[];
}

export interface BusinessDetailOverviewResponse {
  profile: BusinessProfileResponse;
  overview: BusinessOverviewMetrics;
}

export type GetBusinessDetailApiResponse =
  ResponseData<BusinessDetailOverviewResponse>;
