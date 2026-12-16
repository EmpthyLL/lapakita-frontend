"use client";

import { RoleSelectPopover } from "@/components/common/input/RoleSelectPopover";
import {
  BottomNavItem,
  MobileBottomNav,
} from "@/components/common/MobileBottomNav";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
} from "@/components/ui/menubar";
import { cn } from "@/lib/utils";
import {
  ArrowUpRight,
  Building2,
  ChevronDown,
  CircleDollarSign,
  Home,
  Info,
  LayoutDashboard,
  LogOut,
  Mail,
  Settings,
  Star,
  Wallet,
} from "lucide-react";
import { signOut, useSession } from "next-auth/react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LanguageSwitcher } from "../common/LanguageSwitcher";
import { Logo } from "./Logo";

type RoleVariant = "venture" | "owner" | "supplier";

function isNavLinkActive(pathname: string, href: string) {
  if (href.startsWith("#")) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

const getRoleThemeClasses = (role: RoleVariant) => {
  switch (role) {
    case "owner":
      return {
        text: "text-owner",
        bgSoft: "bg-owner/10",
        border: "border-owner/30",
      };
    case "supplier":
      return {
        text: "text-supplier",
        bgSoft: "bg-supplier/10",
        border: "border-supplier/30",
      };
    case "venture":
    default:
      return {
        text: "text-venture",
        bgSoft: "bg-venture/10",
        border: "border-venture/30",
      };
  }
};

export function SiteHeader() {
  const t = useTranslations("common.nav");
  const pathname = usePathname();
  const { data: session } = useSession();

  const isLoggedIn = Boolean(session?.user);
  const activeRole: RoleVariant =
    (session?.user?.activeRole as RoleVariant) || "venture";
  const theme = getRoleThemeClasses(activeRole);

  const currentPersona = session?.user?.personas?.[activeRole];
  const userName =
    currentPersona?.display_name || session?.user?.defaultName || "User";
  const userAvatarUrl =
    currentPersona?.avatar_url || session?.user?.defaultAvatarUrl || "";
  const userEmail = session?.user?.email;

  const navLinks = [
    { label: t("home"), href: "/", icon: Home },
    { label: t("stalls"), href: "/stalls", icon: Building2 },
    { label: t("features"), href: "/features", icon: Star },
    { label: t("about"), href: "/about", icon: Info },
    { label: t("pricing"), href: "/pricing", icon: CircleDollarSign },
    { label: t("contact"), href: "/contact", icon: Mail },
  ];

  const mobileBottomNavItems: BottomNavItem[] = navLinks.map((link) => ({
    label: link.label,
    href: link.href,
    icon: link.icon,
  }));

  const getInitials = (str: string) => {
    if (!str || str.trim() === "") return "U";
    const parts = str.trim().split(" ");
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  const renderProfileMenubar = (compactMobile = false) => (
    <Menubar className="border-none bg-transparent p-0 shadow-none h-auto w-auto">
      <MenubarMenu>
        <MenubarTrigger
          className={cn(
            "group relative flex cursor-pointer items-center rounded-full border border-transparent p-0.5 outline-none transition-all duration-150 focus-visible:ring-2 focus-visible:ring-ring/50 data-[state=open]:bg-transparent data-[state=open]:text-foreground data-[state=open]:ring-2",
            compactMobile ? "gap-0" : "gap-1",
            activeRole === "venture" &&
              "data-[state=open]:border-venture data-[state=open]:ring-venture/20",
            activeRole === "owner" &&
              "data-[state=open]:border-owner data-[state=open]:ring-owner/20",
            activeRole === "supplier" &&
              "data-[state=open]:border-supplier data-[state=open]:ring-supplier/20",
          )}
        >
          <span className="relative flex shrink-0">
            <Avatar className="h-8 w-8 border border-border">
              <AvatarImage
                src={userAvatarUrl}
                alt={userName}
                className="object-cover"
              />
              <AvatarFallback
                className={cn(
                  "font-bold text-xs transition-colors",
                  theme.bgSoft,
                  theme.text,
                )}
              >
                {getInitials(userName)}
              </AvatarFallback>
            </Avatar>
            <span
              className={cn(
                "absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-background",
                {
                  "bg-venture": activeRole === "venture",
                  "bg-owner": activeRole === "owner",
                  "bg-supplier": activeRole === "supplier",
                },
              )}
            />
          </span>
          {!compactMobile && (
            <ChevronDown className="ml-0.5 h-3.5 w-3.5 text-muted-foreground transition-transform duration-150 group-data-[state=open]:rotate-180" />
          )}
        </MenubarTrigger>
        <MenubarContent align="end" className="z-60 w-56">
          <div className="flex flex-col space-y-1 px-3 py-2">
            <p className="text-sm font-semibold leading-none text-foreground truncate">
              {userName}
            </p>
            {userEmail && (
              <p className="text-xs text-muted-foreground truncate">
                {userEmail}
              </p>
            )}
            <p className="text-xs leading-none text-muted-foreground capitalize pt-0.5">
              {t("active_role")}:{" "}
              <span className={cn("font-semibold capitalize", theme.text)}>
                {activeRole}
              </span>
            </p>
          </div>
          <MenubarSeparator />

          <MenubarItem asChild className="cursor-pointer">
            <Link
              href="/dashboard/settings"
              className="flex items-center w-full"
            >
              <Settings className="mr-2 h-4 w-4" /> {t("settings")}
            </Link>
          </MenubarItem>

          <MenubarItem asChild className="cursor-pointer">
            <Link href="/dashboard/wallet" className="flex items-center w-full">
              <Wallet className="mr-2 h-4 w-4" /> {t("wallet")}
            </Link>
          </MenubarItem>

          <RoleSelectPopover
            value={activeRole}
            onChange={(role) => {
              window.location.href = `/dashboard/${role}`;
            }}
            mode="menu"
          />

          <MenubarSeparator />
          <MenubarItem
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="text-destructive focus:text-destructive cursor-pointer"
          >
            <LogOut className="mr-2 h-4 w-4" /> {t("sign_out")}
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-60 w-full border-b border-border backdrop-blur supports-backdrop-filter:bg-background/70",
          "bg-background/90",
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <div className="flex shrink-0 items-center">
            <Logo variant="full" />
          </div>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const active = isNavLinkActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative rounded-md px-3 py-2 text-sm font-medium transition-colors",
                    active
                      ? "font-semibold text-gradient-brand"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                  )}
                >
                  {link.label}
                  {active && (
                    <span className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-gradient-brand" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Auth State & Language Switcher */}
          <div className="hidden items-center gap-2 lg:flex">
            <LanguageSwitcher showLabel={false} />

            <div className="mx-1 h-4 w-px bg-border" />

            {!isLoggedIn ? (
              <>
                <Link href="/login">
                  <Button variant="ghost" size="sm">
                    {t("login")}
                  </Button>
                </Link>
                <Link href="/register">
                  <Button variant="primary" size="sm">
                    {t("get_started")}
                  </Button>
                </Link>
              </>
            ) : (
              <>
                <Link href={`/dashboard/${activeRole}`}>
                  <Button
                    variant={activeRole}
                    size="sm"
                    className="h-8 px-3 text-xs"
                  >
                    <LayoutDashboard className="mr-1.5 size-3.5" />
                    {t("dashboard")}
                    <ArrowUpRight />
                  </Button>
                </Link>
                {renderProfileMenubar(false)}
              </>
            )}
          </div>

          {/* Mobile Header Controls: Language -> Dashboard Icon (variant sesuai activeRole) -> Avatar */}
          <div className="flex items-center gap-2 lg:hidden">
            <LanguageSwitcher showLabel={false} />

            {isLoggedIn ? (
              <>
                <Link
                  href={`/dashboard/${activeRole}`}
                  aria-label={t("dashboard")}
                >
                  <Button
                    variant={activeRole}
                    size="icon"
                    className="h-8 w-8 shrink-0"
                  >
                    <LayoutDashboard className="size-4" />
                  </Button>
                </Link>

                {renderProfileMenubar(true)}
              </>
            ) : (
              <Link href="/login">
                <Button
                  variant="primary"
                  size="sm"
                  className="h-8 px-3 text-xs"
                >
                  {t("login")}
                </Button>
              </Link>
            )}
          </div>
        </div>
        <div className="h-0.5 w-full bg-gradient-brand opacity-70" />
      </header>

      {/* Bottom Nav 6 Menu Utama di Mobile */}
      <MobileBottomNav
        items={mobileBottomNavItems}
        activeClassName="font-semibold text-gradient-brand"
      />
    </>
  );
}
