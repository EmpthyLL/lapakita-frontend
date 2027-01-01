import { Badge } from "@/components/ui/badge";
import { getStallConstantLabel } from "@/lib/data/schema/stall/constants/labels";
import type { StallDetail } from "@/lib/data/schema/stall/get_stall_detail";
import { Building2, Layers, MapPin, Maximize2, Star, Zap } from "lucide-react";

export function StallHeader({ stall }: { stall: StallDetail }) {
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="primary" className="h-auto px-2.5 py-1 font-medium">
          {getStallConstantLabel("propertyType", stall.propertyTypeValue)}
        </Badge>
        <Badge variant="info" className="h-auto px-2.5 py-1 capitalize">
          {getStallConstantLabel("placement", stall.placement)}
        </Badge>
        <Badge variant="secondary" className="h-auto px-2.5 py-1">
          {getStallConstantLabel("permanenceType", stall.permanenceType)}
        </Badge>
        {stall.permanenceType === "semi-permanent" && (
          <Badge variant="owner" className="h-auto gap-1 px-2.5 py-1">
            <Building2 className="h-3 w-3" />
            {stall.parentComplexName}
          </Badge>
        )}
      </div>

      <h1 className="font-heading mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
        {stall.title}
      </h1>

      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
        <span className="flex min-w-0 items-start gap-1.5">
          <MapPin className="h-4 w-4 shrink-0 text-primary" />
          <span className="min-w-0 wrap-break-word">
            {stall.address.suburb}, {stall.address.city},{" "}
            {stall.address.province}
          </span>
        </span>

        {(stall.permanenceType === "permanent" ||
          stall.permanenceType === "semi-permanent") && (
          <>
            <span className="flex items-center gap-1.5">
              <Maximize2 className="h-4 w-4" />
              {stall.sizeSqm} m²
              {stall.permanenceType === "permanent" &&
                ` (${stall.dimensions.lengthMeters}×${stall.dimensions.widthMeters}m)`}
            </span>
            {stall.permanenceType === "permanent" && stall.floorLevel > 0 && (
              <span className="flex items-center gap-1.5">
                <Layers className="h-4 w-4" />
                Floor {stall.floorLevel}
              </span>
            )}
          </>
        )}

        <span className="flex items-center gap-1.5">
          <Zap className="h-4 w-4" />
          {stall.electricityCapacityVA.toLocaleString("id-ID")} VA
        </span>

        <Badge
          variant="warning"
          className="h-auto gap-1 px-2 py-0.5 text-xs font-semibold"
        >
          <Star className="h-3.5 w-3.5 fill-current" />
          {stall.rating.toFixed(1)}
          <span className="font-normal opacity-80">
            ({stall.reviewCount} reviews)
          </span>
        </Badge>
      </div>
    </div>
  );
}
