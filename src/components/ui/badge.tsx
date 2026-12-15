import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        primary: "bg-primary-secondary text-primary [a]:hover:bg-primary/15",
        secondary:
          "bg-secondary text-secondary-foreground [a]:hover:bg-secondary/80",
        outline:
          "border-border bg-transparent text-foreground [a]:hover:bg-muted/60 [a]:hover:text-foreground",
        info: "bg-info/10 text-info [a]:hover:bg-info/20",
        success: "bg-success/10 text-success [a]:hover:bg-success/20",
        warning: "bg-warning/10 text-warning [a]:hover:bg-warning/20",
        destructive:
          "bg-destructive/10 text-destructive [a]:hover:bg-destructive/20",
        venture: "bg-venture-secondary text-venture [a]:hover:bg-venture/15",
        owner: "bg-owner-secondary text-owner [a]:hover:bg-owner/15",
        supplier:
          "bg-supplier-secondary text-supplier [a]:hover:bg-supplier/15",

        /* Blur Semi-Transparan (Glass) */
        glass:
          "border-white/25 bg-white/20 text-white backdrop-blur-md [a]:hover:bg-white/30",
        "glass-primary":
          "border-primary/30 bg-primary/20 text-primary backdrop-blur-md [a]:hover:bg-primary/30",
        "glass-secondary":
          "border-border/50 bg-secondary/45 text-secondary-foreground backdrop-blur-md [a]:hover:bg-secondary/60",
        "glass-info":
          "border-info/30 bg-info/20 text-info backdrop-blur-md [a]:hover:bg-info/30",
        "glass-success":
          "border-success/30 bg-success/20 text-success backdrop-blur-md [a]:hover:bg-success/30",
        "glass-warning":
          "border-warning/30 bg-warning/20 text-warning backdrop-blur-md [a]:hover:bg-warning/30",
        "glass-destructive":
          "border-destructive/30 bg-destructive/20 text-destructive backdrop-blur-md [a]:hover:bg-destructive/30",
        "glass-venture":
          "border-venture/30 bg-venture/20 text-venture backdrop-blur-md [a]:hover:bg-venture/30",
        "glass-owner":
          "border-owner/30 bg-owner/20 text-owner backdrop-blur-md [a]:hover:bg-owner/30",
        "glass-supplier":
          "border-supplier/30 bg-supplier/20 text-supplier backdrop-blur-md [a]:hover:bg-supplier/30",
      },
    },
    defaultVariants: {
      variant: "info",
    },
  },
);

export interface BadgeProps
  extends
    React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
