import { Globe, MoreHorizontal, Store, type LucideIcon } from "lucide-react";
import { z } from "zod";

export interface PlatformMeta {
  value: string;
  label: string;
  logo: string | LucideIcon;
  group: string;
}

const platformLogo = (name: string) => `/img/platform/${name}.svg`;

const otherPlatform = {
  value: "other",
  label: "Other",
  logo: MoreHorizontal,
  group: "Other",
} as const;

export const BUSINESS_FRONT_PLATFORMS = [
  {
    value: "offline_stall",
    label: "Offline Stall",
    logo: Store,
    group: "Offline",
  },
  {
    value: "shopee",
    label: "Shopee",
    logo: platformLogo("shopee"),
    group: "Marketplace",
  },
  {
    value: "tokopedia",
    label: "Tokopedia",
    logo: platformLogo("tokopedia"),
    group: "Marketplace",
  },
  {
    value: "tiktok_shop",
    label: "TikTok Shop",
    logo: platformLogo("tiktok_shop"),
    group: "Marketplace",
  },
  {
    value: "lazada",
    label: "Lazada",
    logo: platformLogo("lazada"),
    group: "Marketplace",
  },
  {
    value: "bukalapak",
    label: "Bukalapak",
    logo: platformLogo("bukalapak"),
    group: "Marketplace",
  },
  {
    value: "blibli",
    label: "Blibli",
    logo: platformLogo("blibli"),
    group: "Marketplace",
  },
  {
    value: "zalora",
    label: "Zalora",
    logo: platformLogo("zalora"),
    group: "Marketplace",
  },
  {
    value: "bhinneka",
    label: "Bhinneka",
    logo: platformLogo("bhinneka"),
    group: "Marketplace",
  },
  {
    value: "alibaba",
    label: "Alibaba",
    logo: platformLogo("alibaba"),
    group: "Marketplace",
  },
  {
    value: "aliexpress",
    label: "AliExpress",
    logo: platformLogo("aliexpress"),
    group: "Marketplace",
  },
  {
    value: "ebay",
    label: "eBay",
    logo: platformLogo("ebay"),
    group: "Marketplace",
  },
  {
    value: "etsy",
    label: "Etsy",
    logo: platformLogo("etsy"),
    group: "Marketplace",
  },
  {
    value: "gofood",
    label: "GoFood",
    logo: platformLogo("gofood"),
    group: "Food Delivery",
  },
  {
    value: "grabfood",
    label: "GrabFood",
    logo: platformLogo("grabfood"),
    group: "Food Delivery",
  },
  {
    value: "shopeefood",
    label: "ShopeeFood",
    logo: platformLogo("shopeefood"),
    group: "Food Delivery",
  },
  {
    value: "instagram",
    label: "Instagram",
    logo: platformLogo("instagram"),
    group: "Social",
  },
  {
    value: "facebook",
    label: "Facebook",
    logo: platformLogo("facebook"),
    group: "Social",
  },
  {
    value: "whatsapp",
    label: "WhatsApp",
    logo: platformLogo("whatsapp"),
    group: "Social",
  },
  {
    value: "telegram",
    label: "Telegram",
    logo: platformLogo("telegram"),
    group: "Social",
  },
  {
    value: "line",
    label: "LINE",
    logo: platformLogo("line"),
    group: "Social",
  },
  {
    value: "google_business",
    label: "Google Business",
    logo: platformLogo("google_business"),
    group: "Social",
  },
  { value: "website", label: "Website", logo: Globe, group: "Website" },
  otherPlatform,
] as const satisfies readonly PlatformMeta[];

export type BusinessFrontPlatform =
  (typeof BUSINESS_FRONT_PLATFORMS)[number]["value"];
export type PlatformGroup =
  (typeof BUSINESS_FRONT_PLATFORMS)[number]["group"];

const PLATFORM_VALUES = BUSINESS_FRONT_PLATFORMS.map(({ value }) => value);

export const businessFrontPlatformEnum = z.enum(
  PLATFORM_VALUES as [BusinessFrontPlatform, ...BusinessFrontPlatform[]],
);

/** Platform tak dikenal (data lama / BE baru) jatuh ke "other". */
export const getPlatformMeta = (platform: string): PlatformMeta =>
  BUSINESS_FRONT_PLATFORMS.find((item) => item.value === platform) ??
  otherPlatform;
