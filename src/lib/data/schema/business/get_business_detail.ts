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
  front_id?: string | null;
  front_name?: string | null;
  nearest_shelf_life_date?: string | null;
  days_until_expiry?: number | null;
}

export interface OverviewProductItem {
  id: string;
  name: string;
  sku?: string | null;
  item_type: string;
  price: number;
  discount_price?: number | null;
  category_name?: string | null;
  is_favorite: boolean;
  is_bestseller: boolean;
}

export interface OverviewStaffItem {
  id: string;
  name: string;
  role_name: string;
  is_active: boolean;
}

export interface OverviewRecentTransactionItem {
  id: string;
  receipt_number: string;
  total_amount: number;
  payment_method: string;
  status: string;
  front_name?: string | null;
  staff_name?: string | null;
  created_at: string;
}

export interface OverviewSupplierOrderItem {
  id: string;
  order_number: string;
  total_amount: number;
  status: string;
  shipping_status: string;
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

  // Detail List
  low_stocks: OverviewStockItem[];
  expiring_stocks: OverviewStockItem[];
  featured_products: OverviewProductItem[];
  staff_members: OverviewStaffItem[];
  recent_transactions: OverviewRecentTransactionItem[];
  pending_orders: OverviewSupplierOrderItem[];
}

export interface BusinessDetailOverviewResponse {
  profile: BusinessProfileResponse;
  overview: BusinessOverviewMetrics;
}

export type GetBusinessDetailApiResponse =
  ResponseData<BusinessDetailOverviewResponse>;
