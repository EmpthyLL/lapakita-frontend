import type { StallDetail } from "@/lib/data/schema/stall/get_stall_detail";
import { ExternalLink, MapPin } from "lucide-react";

export function StallMap({ address }: { address: StallDetail["address"] }) {
  const fullAddress = [
    address.street,
    address.suburb,
    address.district,
    address.city,
    address.province,
    address.postalCode,
    address.country,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <div>
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-semibold text-foreground">Location</h2>
        <a
          href={address.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex shrink-0 items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          Open in Maps
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
      <p className="mt-1.5 flex items-start gap-1.5 text-sm text-muted-foreground">
        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
        <span>{fullAddress}</span>
      </p>

      <div className="mt-4 overflow-hidden rounded-2xl border border-border">
        <iframe
          src={address.embeddedMapUrl}
          className="h-72 w-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Stall location map"
        />
      </div>
    </div>
  );
}
