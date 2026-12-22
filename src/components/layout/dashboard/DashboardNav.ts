import type { Role } from "@/types";
import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  Bell,
  BellRing,
  Boxes,
  Building2,
  CalendarCheck,
  ClipboardList,
  CreditCard,
  FileCheck2,
  Handshake,
  History,
  KeyRound,
  LayoutDashboard,
  Lock,
  Package,
  Phone,
  Radar,
  Receipt,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Store,
  Truck,
  UserCheck,
  UserCog,
  Users,
  Wallet,
} from "lucide-react";

export interface NavItem {
  label: string;
  mobileLabel: string;
  href: string;
  icon: LucideIcon;
  role?: Role;
}

export function stripLocalePrefix(pathname: string): string {
  const segments = pathname.split("/").filter(Boolean);
  const dashboardIdx = segments.findIndex(
    (seg) => seg.toLowerCase() === "dashboard",
  );
  if (dashboardIdx === -1) return pathname;
  return "/" + segments.slice(dashboardIdx).join("/");
}

// ── 1. MAIN DASHBOARD NAV ──────────────────────────────────────────────────
export const DASHBOARD_NAV: Record<Role, NavItem[]> = {
  venture: [
    {
      label: "Overview",
      mobileLabel: "Overview",
      href: "/dashboard/venture",
      icon: LayoutDashboard,
    },
    {
      label: "My Businesses",
      mobileLabel: "Businesses",
      href: "/dashboard/venture/businesses",
      icon: Store,
    },
    {
      label: "My Stalls",
      mobileLabel: "Stalls",
      href: "/dashboard/venture/stalls",
      icon: Building2,
    },
    {
      label: "My Leases",
      mobileLabel: "Leases",
      href: "/dashboard/venture/leases",
      icon: KeyRound,
    },
    {
      label: "Analytics & Reports",
      mobileLabel: "Analytics",
      href: "/dashboard/venture/analytics",
      icon: BarChart3,
    },
    {
      label: "Notifications",
      mobileLabel: "Notifications",
      href: "/dashboard/venture/notifications",
      icon: Bell,
    },
  ],

  owner: [
    {
      label: "Overview",
      mobileLabel: "Overview",
      href: "/dashboard/owner",
      icon: LayoutDashboard,
    },
    {
      label: "Property Portfolio",
      mobileLabel: "Portfolio",
      href: "/dashboard/owner/portfolio",
      icon: Building2,
    },
    {
      label: "Lease Applications",
      mobileLabel: "Applications",
      href: "/dashboard/owner/applications",
      icon: ClipboardList,
    },
    {
      label: "Active Tenancies",
      mobileLabel: "Tenancies",
      href: "/dashboard/owner/tenancies",
      icon: CalendarCheck,
    },
    {
      label: "Analytics & Reports",
      mobileLabel: "Analytics",
      href: "/dashboard/owner/analytics",
      icon: BarChart3,
    },
    {
      label: "Notifications",
      mobileLabel: "Notifications",
      href: "/dashboard/owner/notifications",
      icon: Bell,
    },
  ],

  supplier: [
    {
      label: "Overview",
      mobileLabel: "Overview",
      href: "/dashboard/supplier",
      icon: LayoutDashboard,
    },
    {
      label: "Product Catalog",
      mobileLabel: "Catalog",
      href: "/dashboard/supplier/catalog",
      icon: Package,
    },
    {
      label: "Orders & Shipping",
      mobileLabel: "Orders",
      href: "/dashboard/supplier/orders",
      icon: Truck,
    },
    {
      label: "Regulars & Buyers",
      mobileLabel: "Buyers",
      href: "/dashboard/supplier/subscribers",
      icon: Handshake,
    },
    {
      label: "Demand & Reports",
      mobileLabel: "Demand",
      href: "/dashboard/supplier/demand",
      icon: Radar,
    },
    {
      label: "Notifications",
      mobileLabel: "Notifications",
      href: "/dashboard/supplier/notifications",
      icon: Bell,
    },
  ],
};

// ── 2. WALLET & FINANCIAL NAV ──────────────────────────────────────────────
export const WALLET_NAV: NavItem[] = [
  {
    label: "Wallet Overview",
    mobileLabel: "Overview",
    href: "/dashboard/wallet",
    icon: Receipt,
  },
  {
    label: "Transaction History",
    mobileLabel: "History",
    href: "/dashboard/wallet/history",
    icon: History,
  },
  {
    label: "Subscriptions & Plans",
    mobileLabel: "Subscriptions",
    href: "/dashboard/wallet/subscription",
    icon: CreditCard,
  },
  {
    label: "Payment Methods",
    mobileLabel: "Payments",
    href: "/dashboard/wallet/payment-methods",
    icon: ShieldCheck,
  },
  {
    label: "Finance Alerts",
    mobileLabel: "Alerts",
    href: "/dashboard/wallet/notifications",
    icon: BellRing,
  },
];

// ── 3. SETTINGS NAV ────────────────────────────────────────────────────────
export const SETTINGS_NAV: NavItem[] = [
  {
    label: "General Profile",
    mobileLabel: "Profile",
    href: "/dashboard/settings",
    icon: UserCog,
  },
  {
    label: "Phone & Contact",
    mobileLabel: "Contacts",
    href: "/dashboard/settings/phone",
    icon: Phone,
  },
  {
    label: "Legal Documents",
    mobileLabel: "Legal ID",
    href: "/dashboard/settings/documents",
    icon: FileCheck2,
  },
  {
    label: "Security & Password",
    mobileLabel: "Security",
    href: "/dashboard/settings/password",
    icon: Lock,
  },
  {
    label: "Persona Preferences",
    mobileLabel: "Persona",
    href: "/dashboard/settings/persona",
    icon: UserCheck,
  },
  {
    label: "Notifications",
    mobileLabel: "Notifications",
    href: "/dashboard/settings/notifications",
    icon: Bell,
  },
];

// ── 4. BUSINESS WORKSPACE NAV ──────────────────────────────────────────────
export const BUSINESS_LIST_HREF = "/dashboard/venture/businesses";

export function extractBusinessId(pathname: string): string | null {
  const cleanPath = stripLocalePrefix(pathname);
  const segments = cleanPath.split("/").filter(Boolean);
  // Pola: ["dashboard", "venture", "businesses", ":id", ...]
  if (
    segments[0] === "dashboard" &&
    segments[1] === "venture" &&
    segments[2] === "businesses" &&
    segments[3]
  ) {
    return segments[3];
  }
  return null;
}

export function getBusinessWorkspaceNav(businessId: string): NavItem[] {
  const base = `/dashboard/venture/businesses/${businessId}`;
  return [
    {
      label: "Business Overview",
      mobileLabel: "Overview",
      href: base,
      icon: LayoutDashboard,
    },
    {
      label: "Sales & Transactions",
      mobileLabel: "Sales",
      href: `${base}/transactions`,
      icon: Receipt,
    },
    {
      label: "Products & Items",
      mobileLabel: "Products",
      href: `${base}/products`,
      icon: ShoppingBag,
    },
    {
      label: "Stock & Inventory",
      mobileLabel: "Stocks",
      href: `${base}/stocks`,
      icon: Boxes,
    },
    {
      label: "Staff & Permissions",
      mobileLabel: "Staff",
      href: `${base}/staff`,
      icon: Users,
    },
    {
      label: "Supplier Marketplace",
      mobileLabel: "Marketplace",
      href: `${base}/marketplace`,
      icon: Store,
    },
  ];
}

// ── 5. FOOTER NAV ──────────────────────────────────────────────────────────
export const DASHBOARD_FOOTER_NAV: NavItem[] = [
  {
    label: "Account Settings",
    mobileLabel: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
  {
    label: "Wallet & Payments",
    mobileLabel: "Wallet",
    href: "/dashboard/wallet",
    icon: Wallet,
  },
];
