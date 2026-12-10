"use client";

import {
  BottomNavItem,
  MobileBottomNav,
} from "@/components/common/MobileBottomNav";
import { useRoleContext } from "@/hooks/use-role-context";
import { ArrowLeft } from "lucide-react";
import { usePathname } from "next/navigation";
import {
  BUSINESS_LIST_HREF,
  DASHBOARD_NAV,
  NavItem,
  SETTINGS_NAV,
  WALLET_NAV,
  extractBusinessId,
  getBusinessWorkspaceNav,
} from "./DashboardNav";

export function DashboardMobileBottomNav() {
  const pathname = usePathname();
  const { activeRole, isWalletPage, isSettingsPage } = useRoleContext();

  const businessId = extractBusinessId(pathname);
  const isBusinessPage = Boolean(businessId);

  let items: NavItem[] = DASHBOARD_NAV[activeRole] || DASHBOARD_NAV.venture;

  if (isBusinessPage && businessId) {
    items = getBusinessWorkspaceNav(businessId);
  } else if (isWalletPage) {
    items = WALLET_NAV;
  } else if (isSettingsPage) {
    items = SETTINGS_NAV.filter((item) => !item.href.includes("persona"));
  } else {
    items = items.filter((item) => !item.href.includes("/notifications"));
  }

  const mappedItems: BottomNavItem[] = items.map((item) => {
    const isRoot =
      item.href === `/dashboard/${activeRole}` ||
      item.href === "/dashboard/wallet" ||
      item.href === "/dashboard/settings" ||
      (isBusinessPage && item.href === `/dashboard/business/${businessId}`);

    return {
      label: item.mobileLabel,
      href: item.href,
      icon: item.icon,
      matchPrefixes: isRoot
        ? []
        : pathname === item.href || pathname.endsWith(item.href)
          ? [item.href]
          : undefined,
    };
  });

  const bottomItems: BottomNavItem[] = isBusinessPage
    ? [
        {
          label: "Back",
          href: BUSINESS_LIST_HREF,
          icon: ArrowLeft,
          matchPrefixes: [],
        },
        ...mappedItems,
      ]
    : mappedItems;

  const isGeneralPage = isWalletPage || isSettingsPage;

  return (
    <MobileBottomNav
      items={bottomItems}
      activeClassName={
        isGeneralPage
          ? "text-muted-foreground font-semibold bg-secondary/80"
          : "text-primary font-semibold bg-primary/10"
      }
    />
  );
}
