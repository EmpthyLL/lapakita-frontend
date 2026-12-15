import { Badge } from "@/components/ui/badge";
import { Role } from "@/types";

interface SectionHeadingProps {
  badge: string;
  title: string;
  description: string;
  color?: Role;
}

export function SectionHeading({
  badge,
  title,
  description,
  color = "venture",
}: SectionHeadingProps) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <Badge
        variant={color}
        className="h-auto px-3 py-1 text-xs font-semibold uppercase tracking-wider"
      >
        {badge}
      </Badge>
      <h2 className="font-heading mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-muted-foreground">{description}</p>
    </div>
  );
}
