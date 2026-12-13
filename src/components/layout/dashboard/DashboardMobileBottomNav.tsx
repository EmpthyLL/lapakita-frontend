"use client";

import {
  BottomNavItem,
  MobileBottomNav,
} from "@/components/common/MobileBottomNav";
import { useRoleContext } from "@/hooks/use-role-context";
import { usePathname } from "next/navigation";
import {
  DASHBOARD_NAV,
  NavItem,
  SETTINGS_NAV,
  WALLET_NAV,
  extractBusinessId,
  getBusinessWorkspaceNav,
  stripLocalePrefix,
} from "./DashboardNav";

export function DashboardMobileBottomNav() {
  const pathname = usePathname();
  const cleanPath = stripLocalePrefix(pathname);
  const { activeRole, isWalletPage, isSettingsPage } = useRoleContext();

  const businessId = extractBusinessId(cleanPath);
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

  const bottomItems: BottomNavItem[] = items.map((item) => {
    const isRoot =
      item.href === `/dashboard/${activeRole}` ||
      item.href === "/dashboard/wallet" ||
      item.href === "/dashboard/settings" ||
      (isBusinessPage &&
        item.href === `/dashboard/venture/businesses/${businessId}`);

    return {
      label: item.mobileLabel,
      href: item.href,
      icon: item.icon,
      matchPrefixes: isRoot
        ? []
        : cleanPath === item.href || cleanPath.startsWith(`${item.href}/`)
          ? [item.href]
          : undefined,
    };
  });

  const isGeneralPage = !isBusinessPage && (isWalletPage || isSettingsPage);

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
