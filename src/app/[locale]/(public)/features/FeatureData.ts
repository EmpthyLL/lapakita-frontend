import { Role } from "@/types";
import type { LucideIcon } from "lucide-react";
import {
  Activity,
  BadgeAlert,
  Building,
  Building2,
  CalendarClock,
  ClipboardCheck,
  ClipboardList,
  Compass,
  EyeOff,
  FileSpreadsheet,
  Gauge,
  Handshake,
  Key,
  LayoutDashboard,
  Lock,
  MapPin,
  Megaphone,
  Package,
  Percent,
  Radar,
  Repeat,
  ScanSearch,
  ShieldCheck,
  ShoppingCart,
  SlidersHorizontal,
  Store,
  Tag,
  Target,
  Tent,
  Truck,
  UserCheck,
  Users,
  Vault,
  Wallet,
  Zap,
} from "lucide-react";

export interface FeatureItem {
  icon: LucideIcon;
  title: string;
  description: string;
  tier?: "free" | "premium";
}

export interface FeatureGroup {
  title: string;
  description?: string;
  items: FeatureItem[];
}

export interface RoleContent {
  label: string;
  badge: string;
  headline: string;
  description: string;
  groups: FeatureGroup[];
  color: Role;
}

export const ROLE_CONTENT: Record<Role, RoleContent> = {
  venture: {
    label: "Venture",
    badge: "For Business Ventures & Entrepreneurs",
    headline: "From Business Idea to Daily Retail Operations",
    color: "venture",
    description:
      "Ventures are business owners first, stall renters second. Whether you run a physical stall, market booth, pop-up event, or online storefront, you get the same toolkit — with zero artificial limits on staff or businesses.",
    groups: [
      {
        title: "Multi-Business, Fronts & POS Hub",
        description:
          "Works the same whether you rent a physical stall or sell entirely online — no stall required to use any of this.",
        items: [
          {
            icon: Building2,
            title: "Multiple Business Profiles & Fronts",
            description:
              "Run multiple businesses from one account and separate each sales channel — offline stalls, Shopee, GoFood, or GrabFood — with its own stock allocation and item pricing.",
          },
          {
            icon: ShoppingCart,
            title: "Built-in POS & Spreadsheet Import",
            description:
              "Ring up sales directly on the cashier screen with digital receipts, or import your existing spreadsheet transaction logs to keep everything tracked in one place.",
          },
          {
            icon: Users,
            title: "Unlimited Staff Accounts & Permissions",
            description:
              "Create as many staff accounts as you need with PIN-protected logins and granular permissions — control who can view stock history, place supplier order requests, or see sales summaries.",
          },
          {
            icon: Wallet,
            title: "Spend-Only Fund Allocations",
            description:
              "Set aside budget pockets per business and allocate funds down to specific fronts strictly for platform spending — keeping your main wallet separate from daily sales cash.",
          },
        ],
      },
      {
        title: "Stall & Event Spot Discovery",
        items: [
          {
            icon: Key,
            title: "Operational Permanence Search Tabs",
            description:
              "Filter spaces by 3 distinct operational levels: Permanent (24/7 access), Semi-Permanent (malls, traditional markets, food courts), or Temporary (pop-up bazaar booths & street vendor spots).",
          },
          {
            icon: MapPin,
            title: "Landmark & Radius Search",
            description:
              "Search by city or street, or pair a landmark (campuses, schools, office districts) with a custom radius distance to find nearby stalls.",
          },
          {
            icon: SlidersHorizontal,
            title: "Multi-Filter Specs, Size & Facilities",
            description:
              "Filter spaces by property type (Shophouse, Mall Island, Open Market Stall, Food Court), placement (Indoor, Semi-Outdoor, Outdoor), floor size (sqm), and essential facilities.",
          },
          {
            icon: Target,
            title: "Preset Rent & Deposit Range",
            description:
              "Select your business type and permanence level to see realistic Min–Max rent and security deposit ranges based on our valuation presets — no manual capital or break-even math required.",
          },
          {
            icon: Tent,
            title: "Pop-Up & Bazaar Event Booking",
            description:
              "Discover and apply for short-term festival booths or food truck spots with transparent registration windows, slot counts, and fixed event schedules.",
          },
        ],
      },
      {
        title: "Context-Aware Supplier Marketplace",
        items: [
          {
            icon: Store,
            title: "Shop Suppliers In-Dashboard",
            description:
              "Order raw materials without leaving your business dashboard — no separate app to juggle. Expired supplier batches are automatically blocked from purchase.",
          },
          {
            icon: Handshake,
            title: "Matched to Your Business",
            description:
              "See a curated supplier catalog based on what you sell — a coffee shop sees bean and milk suppliers first, automatically.",
          },
        ],
      },
      {
        title: "Operations Intelligence & Summarizer",
        description:
          "All insights run strictly on your own sales, stock, and profit-range data — useful from day one without relying on outside market data.",
        items: [
          {
            icon: Activity,
            title: "Basic Health & Expiry Alerts",
            description:
              "Daily snapshots of gross revenue, transaction counts, low-stock warnings, and alerts for batches nearing or past their shelf life.",
            tier: "free",
          },
          {
            icon: Compass,
            title: "Stock & Shelf-Life Recommendations",
            description:
              "Calculate average usage from your own stock history to flag when to increase restock quantities (frequent stockouts) or reduce orders (items left near expiry).",
            tier: "premium",
          },
          {
            icon: Tag,
            title: "Profit Range Guardrail Alerts",
            description:
              "Set your own min–max profit range per item and per front. Get timely alerts when fast-moving items have room to move up or slow items can be discounted or lowered — never crossing your floor.",
            tier: "premium",
          },
          {
            icon: FileSpreadsheet,
            title: "Business Analysis Summarizer",
            description:
              "Generate a downloadable analysis summary for any selected business — combining front rankings, side-by-side front comparisons, sales trends, stock health, and spoilage in one report.",
            tier: "premium",
          },
        ],
      },
    ],
  },

  owner: {
    label: "Stall Owner",
    badge: "For Property & Space Owners",
    headline: "Transparent Portfolio Management & Dispute-Free Leasing",
    color: "owner",
    description:
      "Owners manage a portfolio, not just a lease. Focus on occupancy, payment certainty, and keeping the process dispute-free across permanent, market, and event spaces — with no limits on how many stalls you list.",
    groups: [
      {
        title: "Portfolio Dashboard",
        items: [
          {
            icon: LayoutDashboard,
            title: "Real-Time Occupancy Overview",
            description:
              "See which stalls are occupied, vacant, or active in short-term events across your whole portfolio at a glance.",
          },
          {
            icon: CalendarClock,
            title: "Lease Expiry Tracking",
            description:
              "Get a heads-up as a tenant's lease approaches its end date, so nothing lapses unnoticed.",
          },
          {
            icon: EyeOff,
            title: "Manual Relisting Control",
            description:
              "No inaccurate 'available soon' status. Active stalls remain hidden until you personally inspect, clean, and manually republish them.",
          },
        ],
      },
      {
        title: "Tenant Vetting & Flexible Leasing",
        items: [
          {
            icon: UserCheck,
            title: "Tenant Profile & Rating Review",
            description:
              "Check a prospective tenant's multi-category ratings and past lease track record before approving their application — without exposing their private business data.",
          },
          {
            icon: ClipboardCheck,
            title: "Approve or Reject in One Queue",
            description:
              "Review incoming applications for permanent stalls, managed complex kiosks, or bazaar booths and manage approvals from a single queue.",
          },
          {
            icon: Lock,
            title: "Price-Locked Lease Terms",
            description:
              "Once approved, rent and deposit terms are locked into the contract — no changing terms mid-lease.",
          },
          {
            icon: ShieldCheck,
            title: "Custom Rules & Anti-Spam Commitment",
            description:
              "Configure flexible start dates, minimum lease terms, operating days, and payment cycles. Two failed payments within 30 days flag a tenant for 30 days, deduct one star from their rating per failure, and require a 35% refundable commitment deposit on future applications.",
          },
        ],
      },
      {
        title: "Overdue Management & Deposit Protection",
        items: [
          {
            icon: BadgeAlert,
            title: "Red Overdue Badges",
            description:
              "Clear, non-intrusive indicators that highlight missed due dates without premature alerts.",
          },
          {
            icon: Vault,
            title: "Escrow-Held Security Deposit",
            description:
              "Deposits sit safely in a neutral escrow account for the length of the lease — protecting both owner and venture.",
          },
          {
            icon: ScanSearch,
            title: "Photo-Evidence Damage Claims",
            description:
              "Claiming part of a deposit for damage requires timestamped photo evidence attached directly to the claim.",
          },
        ],
      },
      {
        title: "Stall Strategy & Tenant Intelligence",
        description:
          "Built from your own stall history, tenant lease ratings, and specification presets — works immediately without exposing private venture records.",
        items: [
          {
            icon: Percent,
            title: "Preset Rent Price Range",
            description:
              "Get a structured Min–Mid–Max rent reference calculated from your stall's property type, size, facilities, and nearby landmarks.",
            tier: "free",
          },
          {
            icon: UserCheck,
            title: "Tenant Application Approval Analysis",
            description:
              "Evaluate incoming applicants using their multi-category ratings and past lease history — receiving an Approve vs. Decline percentage score with clear reasons behind each factor.",
            tier: "premium",
          },
          {
            icon: Tag,
            title: "Smart Rent Pricing Alerts",
            description:
              "Get actionable alerts comparing your set price against the preset range and stall demand — flagging when to lower toward Min for long vacancies or raise when inquiries run high.",
            tier: "premium",
          },
          {
            icon: Building,
            title: "Vacancy & Lease History Report",
            description:
              "Track estimated vacancy losses since each stall was last opened, longest lease duration, and average stay lengths across your portfolio.",
            tier: "premium",
          },
        ],
      },
    ],
  },

  supplier: {
    label: "Supplier",
    badge: "For B2B Distributors & Wholesalers",
    headline: "Direct SME Matchmaking & Predictable Recurring Orders",
    color: "supplier",
    description:
      "Suppliers are positioned as B2B marketplace partners — matched directly with UMKM ventures, equipped with shelf-life protection and flexible loyalty discount rules.",
    groups: [
      {
        title: "Direct SME Matchmaking",
        items: [
          {
            icon: Handshake,
            title: "In-Dashboard Catalog Placement",
            description:
              "Your catalog shows up automatically on the purchasing page of ventures operating within your target business categories.",
          },
          {
            icon: Megaphone,
            title: "Zero Advertising Spend",
            description:
              "Reach active business ventures who need your raw materials — no ad budget required to be seen.",
          },
        ],
      },
      {
        title: "Regular Buyers & Loyalty Rules",
        items: [
          {
            icon: Repeat,
            title: "Regular Buyer Designation",
            description:
              "Ventures can save you as a regular supplier for specific ingredients or inventory items.",
          },
          {
            icon: Zap,
            title: "1-Click Inventory Reorder",
            description:
              "When a venture's stock runs low, restocking from your catalog takes a single click from their dashboard.",
          },
          {
            icon: Tag,
            title: "Custom Loyalty & Volume Discount Rules",
            description:
              "Set your own active/inactive discount rules (flat or %) per product or catalog-wide based on order count, total quantity, total spend, or profit contribution.",
            tier: "free",
          },
        ],
      },
      {
        title: "Fulfillment & Catalog Control",
        items: [
          {
            icon: ClipboardList,
            title: "B2B Order Management",
            description:
              "Manage incoming orders, item breakdowns, and delivery destinations in one place.",
          },
          {
            icon: Truck,
            title: "Digital Delivery Notes",
            description:
              "Generate digital delivery notes automatically upon order fulfillment.",
          },
          {
            icon: Package,
            title: "Catalog, MOQ & Shelf-Life Tracking",
            description:
              "Configure tiered wholesale pricing, minimum order quantities, and batch shelf-life dates so expired stock is automatically kept off the marketplace.",
          },
        ],
      },
      {
        title: "B2B Marketplace Analytics",
        items: [
          {
            icon: Gauge,
            title: "Order Velocity & Expiry Alerts",
            description:
              "Track overall sales volume, fast-moving products, and warehouse batches nearing their shelf life.",
            tier: "free",
          },
          {
            icon: Radar,
            title: "Buyer & Regular Restock Breakdown",
            description:
              "Downloadable breakdown of which business types buy from you (including buyers outside your target categories) and average restock cycles of your regular buyers.",
            tier: "premium",
          },
          {
            icon: ScanSearch,
            title: "Top Missing Stock Opportunities",
            description:
              "See the top 5–10 stock items commonly held by businesses in your target categories that aren't in your catalog yet.",
            tier: "premium",
          },
          {
            icon: Percent,
            title: "Smart Pricing & Discount Suggestions",
            description:
              "Get pricing alerts within your own profit range and data-backed suggestions for loyalty discounts once regular buyers pass your profit thresholds.",
            tier: "premium",
          },
        ],
      },
    ],
  },
};

export const ROLE_ORDER: Role[] = ["venture", "owner", "supplier"];
