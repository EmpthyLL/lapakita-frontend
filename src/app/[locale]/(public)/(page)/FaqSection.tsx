"use client";

import { FAQAccordion, FaqItem } from "@/components/common/FAQAccordion";
import { Button } from "@/components/ui/button";
import { HelpCircle, MessageCircleQuestion } from "lucide-react";
import Link from "next/link";

const FAQS: FaqItem[] = [
  {
    question: "What is Lapakita and how does it work?",
    answer:
      "Lapakita is an all-in-one digital operating platform for SMEs. It unifies physical stall rentals (permanent, semi-permanent, and temporary bazaar spots), built-in POS with multi-front management, smart operational alerts, and a B2B supplier marketplace into a single ecosystem.",
  },
  {
    question: "How do I search and rent a stall or event spot as a venture?",
    answer:
      "Filter by operational permanence level (Permanent, Semi-Permanent, or Temporary Bazaar), city, landmark radius, and facilities. You can also use our Target ROI filter: input your capital or daily revenue target to find spaces with mathematically matching rent economics.",
    roleType: "venture",
  },
  {
    question: "Can I use Lapakita's POS without renting a physical stall?",
    answer:
      "Yes, absolutely! Businesses operating from home, online stores, cloud kitchens, or third-party rentals are completely welcome to use our built-in POS, unlimited staff accounts, spend-only fund allocations, inventory tracking, and supplier marketplace.",
    roleType: "venture",
  },
  {
    question: "How do I list my stall or bazaar booth as a property owner?",
    answer:
      "Register an account, open the Owner Dashboard, select the permanence type, and publish your listing with photos, rent rates (with a built-in Min–Mid–Max preset price range), and specific rules such as opening hours or event schedules & slot counts. You can review tenant ratings and applications before approving any contract.",
    roleType: "owner",
  },
  {
    question: "How are rent payments and security deposits managed?",
    answer:
      "Rent collection is tracked automatically with clear due-date alerts. Security deposits are held safely in a neutral Escrow Payment Gateway account and are strictly reserved for verified physical property damage or unreturned key fees upon exit.",
    roleType: "owner",
  },
  {
    question: "How do I become a supplier on Lapakita?",
    answer:
      "Sign up or switch your role to Supplier from your profile menu, complete a quick verification, and upload your B2B product catalog with MOQ rules, tiered pricing, and batch shelf-life dates so expired stock is automatically kept off the marketplace.",
    roleType: "supplier",
  },
  {
    question: "How does the B2B Supplier marketplace work?",
    answer:
      "Suppliers showcase their wholesale catalogs directly inside the procurement dashboards of matching venture businesses without paying for ads. Ventures can save you as a regular supplier for 1-click inventory reordering, and you can set custom flat or percentage loyalty discount rules based on order count, quantity, spend, or profit contribution.",
    roleType: "supplier",
  },
  {
    question: "What are the pricing options for Premium features?",
    answer:
      "Core operations — POS, unlimited staff, multiple fronts, stall listings, preset rent ranges, and supplier catalogs — are completely free. For optional smart alerts, stock/shelf-life recommendations, tenant approval analysis, and summary reports, you can pick a Single-Role Plan at Rp 19,000/month (Rp 171,000/year) or an All-Access Ecosystem Bundle at Rp 45,000/month (Rp 405,000/year).",
  },
  {
    question:
      "What if I already have an active Single-Role pass and want to buy the All-Access Bundle?",
    answer:
      "You will never be charged twice for a role you already own. You can't re-purchase a Single-Role pass that is still active, and if you upgrade to the All-Access Bundle while a Single-Role pass is running, the value of your active role is automatically subtracted from the bundle price — whether you have a monthly or annual pass.",
  },
  {
    question: "Can I switch between roles with a single account?",
    answer:
      "Yes! A single Lapakita account allows you to operate as a Business Venture, Stall Owner, and Supplier simultaneously. Simply use the Role Switcher menu in your profile to jump between dashboards without logging out.",
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-secondary">
            <HelpCircle className="h-6 w-6 text-primary" />
          </div>
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            FAQ
          </span>
          <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-muted-foreground">
            Everything you need to know about renting, listing, and supplying on
            Lapakita.
          </p>
        </div>

        <FAQAccordion items={FAQS} />

        <div className="mt-12 flex flex-col items-center gap-4 rounded-2xl border border-border bg-secondary/40 p-6 text-center sm:flex-row sm:justify-between sm:text-left">
          <div className="flex items-center gap-3">
            <MessageCircleQuestion className="h-8 w-8 shrink-0 text-primary" />
            <div>
              <p className="text-sm font-semibold text-foreground">
                Still have questions?
              </p>
              <p className="text-sm text-muted-foreground">
                Our team is happy to help you get started.
              </p>
            </div>
          </div>
          <Button asChild>
            <Link href="/contact">Contact Us</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
