import { FaqItem } from "@/components/common/FAQAccordion";
import type { Role } from "@/types";

export interface PricingFeatureRow {
  feature: string;
  free: boolean;
  premium: boolean;
  /** Override the default "Included" label for a non-boolean distinction, e.g. "Basic" vs "Advanced". */
  freeLabel?: string;
  premiumLabel?: string;
}

export const PRICING_FEATURE_TABLES: Record<Role, PricingFeatureRow[]> = {
  venture: [
    {
      feature: "Multiple Business Profiles & Fronts",
      free: true,
      premium: true,
    },
    { feature: "Built-in POS & CSV/Excel Import", free: true, premium: true },
    {
      feature: "Unlimited Staff Accounts & Permissions",
      free: true,
      premium: true,
    },
    { feature: "Spend-Only Fund Allocations", free: true, premium: true },
    {
      feature: "Landmark, Radius & Preset Rent/Deposit Search",
      free: true,
      premium: true,
    },
    { feature: "B2B Supplier Marketplace Access", free: true, premium: true },
    { feature: "Basic Health & Expiry Alerts", free: true, premium: true },
    {
      feature: "Stock & Shelf-Life Recommendations",
      free: false,
      premium: true,
    },
    { feature: "Profit Range Guardrail Alerts", free: false, premium: true },
    {
      feature: "Business Analysis Summarizer & Front Comparison",
      free: false,
      premium: true,
    },
  ],
  owner: [
    {
      feature: "Unlimited Stall Portfolio & Occupancy Overview",
      free: true,
      premium: true,
    },
    { feature: "Tenant Vetting & Approval Queue", free: true, premium: true },
    {
      feature: "Price-Locked Digital Lease Contracts",
      free: true,
      premium: true,
    },
    {
      feature: "Escrow Deposit & Photo Damage Claims",
      free: true,
      premium: true,
    },
    { feature: "Manual Relisting & Overdue Badges", free: true, premium: true },
    {
      feature: "Preset Rent Price Range (Min–Mid–Max)",
      free: true,
      premium: true,
    },
    {
      feature: "Tenant Application Approval Analysis",
      free: false,
      premium: true,
    },
    { feature: "Smart Rent Pricing Alerts", free: false, premium: true },
    { feature: "Vacancy & Lease History Report", free: false, premium: true },
  ],
  supplier: [
    {
      feature: "In-Dashboard SME Catalog Placement",
      free: true,
      premium: true,
    },
    { feature: "Zero Advertising Spend Exposure", free: true, premium: true },
    {
      feature: "MOQ, Tiered Pricing & Shelf-Life Tracking",
      free: true,
      premium: true,
    },
    {
      feature: "B2B Order & Digital Delivery Notes",
      free: true,
      premium: true,
    },
    {
      feature: "Regular Buyer Designation & 1-Click Reorder",
      free: true,
      premium: true,
    },
    {
      feature: "Custom Loyalty & Volume Discount Rules",
      free: true,
      premium: true,
    },
    { feature: "Order Velocity & Expiry Alerts", free: true, premium: true },
    {
      feature: "Buyer & Regular Restock Breakdown",
      free: false,
      premium: true,
    },
    { feature: "Top Missing Stock Opportunities", free: false, premium: true },
    {
      feature: "Smart Pricing & Discount Suggestions",
      free: false,
      premium: true,
    },
  ],
};

export const ROLE_LABELS: Record<Role, string> = {
  venture: "For Business Ventures",
  owner: "For Stall Owners",
  supplier: "For B2B Suppliers",
};

export const PRICING_FAQS: FaqItem[] = [
  {
    question: "Will I be automatically charged every month?",
    answer:
      "No. Lapakita uses a prepaid Active Pass model. There are no forced auto-debits or recurring subscription traps. You simply pay for 30 days (or 1 year) of premium access, and when your pass expires, you decide whether to renew, switch plans, or continue on the Free tier.",
  },
  {
    question: "Can I switch my active plan in the middle of a billing period?",
    answer:
      "Your selected plan remains active until its expiration date. Once your current pass completes its duration (e.g., at the end of the 30-day period), you can freely choose a different single-role plan or upgrade to the All-Access Ecosystem Bundle.",
  },
  {
    question: "What happens when my Premium pass expires?",
    answer:
      "Your account simply transitions back to the Free tier. None of your POS records, staff accounts, stall listings, catalog items, or historical contract data will be deleted or locked. You only lose access to advanced alerts and analysis tools until you purchase a new pass.",
  },
  {
    question:
      "What is the difference between Single-Role and All-Access passes?",
    answer:
      "The Single-Role Pass (Rp 19,000/month) unlocks advanced analytics and alerts specifically for one persona — either Business Venture, Stall Owner, or B2B Supplier. The All-Access Bundle (Rp 45,000/month) unlocks all premium features across all three roles simultaneously under a single account.",
  },
  {
    question: "Why are POS, unlimited staff, and multiple fronts free?",
    answer:
      "Lapakita grows when our ecosystem grows. Core operational tools — POS, unlimited staff accounts, multiple fronts, stall listings, and supplier catalogs — stay free with no artificial caps so every SME can run smoothly. Paid passes only cover optional analytics, smart alerts, and summary reports.",
  },
  {
    question: "Can I upgrade from Billed Monthly to Billed Annually?",
    answer:
      "Yes. Once your current monthly pass expires, you can select the Billed Annually option at checkout to enjoy the discounted rate (Rp 171,000/year for Single-Role or Rp 405,000/year for All-Access).",
  },
];
