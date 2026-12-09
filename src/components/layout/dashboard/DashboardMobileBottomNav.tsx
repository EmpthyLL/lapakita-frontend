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
} from "./DashboardNav";

export function DashboardMobileBottomNav() {
  const pathname = usePathname();
  const { activeRole, isWalletPage, isSettingsPage } = useRoleContext();

  let items: NavItem[] = DASHBOARD_NAV[activeRole] || DASHBOARD_NAV.venture;

  if (isWalletPage) {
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
      item.href === "/dashboard/settings";

    return {
      label: item.mobileLabel,
      href: item.href,
      icon: item.icon,
      matchPrefixes: isRoot
        ? []
        : pathname === item.href
          ? [item.href]
          : undefined,
    };
  });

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
