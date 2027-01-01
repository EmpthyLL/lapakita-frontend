"use client";

import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export interface BottomNavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  matchPrefixes?: string[];
  exactMatch?: boolean;
}

interface MobileBottomNavProps {
  items: BottomNavItem[];
  activeClassName?: string;
  inactiveClassName?: string;
  className?: string;
}

function stripLocale(pathname: string): string {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length > 1 && /^[a-z]{2}(-[A-Z]{2})?$/i.test(segments[0])) {
    return "/" + segments.slice(1).join("/");
  }
  return pathname || "/";
}

export function MobileBottomNav({
  items,
  activeClassName = "text-primary font-semibold bg-primary/10",
  inactiveClassName = "text-muted-foreground hover:text-foreground",
  className,
}: MobileBottomNavProps) {
  const pathname = usePathname();
  const normalizedPath = stripLocale(pathname);

  return (
    <nav
      aria-label="Mobile navigation"
      className={cn(
        "fixed bottom-0 left-0 right-0 z-50 flex md:hidden items-center justify-around border-t border-border bg-background/95 px-1 py-1.5 backdrop-blur-lg supports-backdrop-filter:bg-background/80 shadow-lg overflow-x-auto",
        className,
      )}
    >
      {items.map((item) => {
        const isExact = item.exactMatch || item.href === "/";
        const isActive = isExact
          ? normalizedPath === item.href
          : normalizedPath === item.href ||
            normalizedPath.startsWith(`${item.href}/`) ||
            (item.matchPrefixes?.some(
              (prefix) =>
                normalizedPath === prefix ||
                normalizedPath.startsWith(`${prefix}/`),
            ) ??
              false);

        const Icon = item.icon;

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "flex flex-col items-center justify-center gap-1 rounded-xl px-2 py-1 text-[10px] font-medium transition-all shrink-0 min-w-12",
              isActive ? activeClassName : inactiveClassName,
            )}
          >
            <Icon className="h-4.5 w-4.5 shrink-0" />
            <span className="truncate max-w-16">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
