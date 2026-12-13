import { Store } from "lucide-react";
import BusinessList from "./businessList";

export default function BusinessesPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 pb-12">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
        <div className="pointer-events-none absolute top-0 right-0 h-32 w-32 translate-x-8 -translate-y-8 rounded-full bg-gradient-brand opacity-10 blur-2xl" />
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Store className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-heading text-xl font-bold text-foreground">
              My Businesses
            </h1>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Kelola bisnis dan front channel penjualan Anda untuk masuk ke
              business mode.
            </p>
          </div>
        </div>
      </div>

      <BusinessList />
    </div>
  );
}
