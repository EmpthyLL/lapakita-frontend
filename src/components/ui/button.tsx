import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import * as React from "react";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 cursor-pointer items-center justify-center rounded-md border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-1 aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        /* Default Primary */
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        primary: "bg-primary text-primary-foreground hover:bg-primary/90",
        "primary-secondary":
          "border-primary/20 bg-primary-secondary text-primary hover:bg-primary/10",
        "outline-primary":
          "border-primary/30 bg-primary/10 text-primary hover:bg-primary/20 focus-visible:ring-primary/20 dark:bg-primary/20 dark:hover:bg-primary/30",

        /* Fixed Explicit Roles */
        venture:
          "bg-venture text-venture-foreground hover:bg-venture/90 focus-visible:ring-venture/50",
        "venture-secondary":
          "border-venture/30 bg-venture-secondary text-venture hover:bg-venture/10",
        "outline-venture":
          "border-venture/30 bg-venture/10 text-venture hover:bg-venture/20 focus-visible:ring-venture/20 dark:bg-venture/20 dark:hover:bg-venture/30",

        owner:
          "bg-owner font-semibold text-owner-foreground hover:bg-owner/90 focus-visible:ring-owner/50",
        "owner-secondary":
          "border-owner/30 bg-owner-secondary text-owner hover:bg-owner/10",
        "outline-owner":
          "border-owner/30 bg-owner/10 text-owner hover:bg-owner/20 focus-visible:ring-owner/20 dark:bg-owner/20 dark:hover:bg-owner/30",

        supplier:
          "bg-supplier text-supplier-foreground hover:bg-supplier/90 focus-visible:ring-supplier/50",
        "supplier-secondary":
          "border-supplier/30 bg-supplier-secondary text-supplier hover:bg-supplier/10",
        "outline-supplier":
          "border-supplier/30 bg-supplier/10 text-supplier hover:bg-supplier/20 focus-visible:ring-supplier/20 dark:bg-supplier/20 dark:hover:bg-supplier/30",

        /* Statuses */
        success:
          "bg-success text-success-foreground hover:bg-success/90 focus-visible:ring-success/50",
        "outline-success":
          "border-success/30 bg-success/10 text-success hover:bg-success/20 focus-visible:ring-success/20 dark:bg-success/20 dark:hover:bg-success/30",

        warning:
          "bg-warning text-warning-foreground hover:bg-warning/90 focus-visible:ring-warning/50",
        "outline-warning":
          "border-warning/30 bg-warning/10 text-warning hover:bg-warning/20 focus-visible:ring-warning/20 dark:bg-warning/20 dark:hover:bg-warning/30",

        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90 focus-visible:ring-destructive/50",
        "outline-destructive":
          "border-destructive/30 bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30",

        info: "bg-info text-info-foreground hover:bg-info/90 focus-visible:ring-info/50",
        "outline-info":
          "border-info/30 bg-info/10 text-info hover:bg-info/20 focus-visible:ring-info/20 dark:bg-info/20 dark:hover:bg-info/30",

        /* Ghost Roles & Statuses */
        "ghost-primary":
          "text-primary hover:bg-primary/10 focus-visible:ring-primary/50",
        "ghost-venture":
          "text-venture hover:bg-venture/10 focus-visible:ring-venture/50",
        "ghost-owner":
          "text-owner hover:bg-owner/10 focus-visible:ring-owner/50",
        "ghost-supplier":
          "text-supplier hover:bg-supplier/10 focus-visible:ring-supplier/50",
        "ghost-success":
          "text-success hover:bg-success/10 focus-visible:ring-success/50",
        "ghost-warning":
          "text-warning hover:bg-warning/10 focus-visible:ring-warning/50",
        "ghost-destructive":
          "text-destructive hover:bg-destructive/10 focus-visible:ring-destructive/50",
        "ghost-info": "text-info hover:bg-info/10 focus-visible:ring-info/50",

        /* Link Roles & Statuses */
        "link-primary":
          "text-primary underline-offset-4 hover:underline focus-visible:ring-primary/50",
        "link-venture":
          "text-venture underline-offset-4 hover:underline focus-visible:ring-venture/50",
        "link-owner":
          "text-owner underline-offset-4 hover:underline focus-visible:ring-owner/50",
        "link-supplier":
          "text-supplier underline-offset-4 hover:underline focus-visible:ring-supplier/50",
        "link-success":
          "text-success underline-offset-4 hover:underline focus-visible:ring-success/50",
        "link-warning":
          "text-warning underline-offset-4 hover:underline focus-visible:ring-warning/50",
        "link-destructive":
          "text-destructive underline-offset-4 hover:underline focus-visible:ring-destructive/50",
        "link-info":
          "text-info underline-offset-4 hover:underline focus-visible:ring-info/50",

        /* Glass (Blur Semi-Transparan) */
        glass:
          "border-white/25 bg-white/20 text-white backdrop-blur-md hover:bg-white/30 focus-visible:ring-white/40",
        "glass-primary":
          "border-primary/30 bg-primary/20 text-primary backdrop-blur-md hover:bg-primary/30 focus-visible:ring-primary/40",
        "glass-venture":
          "border-venture/30 bg-venture/20 text-venture backdrop-blur-md hover:bg-venture/30 focus-visible:ring-venture/40",
        "glass-owner":
          "border-owner/30 bg-owner/20 text-owner backdrop-blur-md hover:bg-owner/30 focus-visible:ring-owner/40",
        "glass-supplier":
          "border-supplier/30 bg-supplier/20 text-supplier backdrop-blur-md hover:bg-supplier/30 focus-visible:ring-supplier/40",
        "glass-success":
          "border-success/30 bg-success/20 text-success backdrop-blur-md hover:bg-success/30 focus-visible:ring-success/40",
        "glass-warning":
          "border-warning/30 bg-warning/20 text-warning backdrop-blur-md hover:bg-warning/30 focus-visible:ring-warning/40",
        "glass-destructive":
          "border-destructive/30 bg-destructive/20 text-destructive backdrop-blur-md hover:bg-destructive/30 focus-visible:ring-destructive/40",
        "glass-info":
          "border-info/30 bg-info/20 text-info backdrop-blur-md hover:bg-info/30 focus-visible:ring-info/40",

        /* Standards */
        outline:
          "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)]",
        ghost:
          "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 gap-1.5 px-4 has-[>svg]:pr-3 has-[>svg]:pl-3",
        xs: "h-6 gap-1 rounded-lg px-2 text-xs [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1 rounded-lg px-3 text-xs [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-11 gap-1.5 px-6 rounded-xl text-sm",
        icon: "size-10 rounded-lg",
        "icon-xs": "size-6 rounded-md [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8 rounded-md",
        "icon-lg": "size-11 rounded-xl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  isLoading?: boolean;
  hasAccess?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      isLoading = false,
      hasAccess = true,
      disabled,
      children,
      ...props
    },
    ref,
  ) => {
    if (!hasAccess) return null;

    const Comp = asChild ? Slot : "button";

    const spinnerSize = size === "sm" || size === "xs" ? "size-3.5" : "size-4";

    const content = isLoading ? (
      <>
        <Loader2 className={cn(spinnerSize, "animate-spin")} />
        {!size?.toString().startsWith("icon") && (
          <span className="inline-flex items-center">{children}</span>
        )}
      </>
    ) : (
      children
    );

    return (
      <Comp
        data-slot="button"
        ref={ref}
        type={asChild ? undefined : "button"}
        disabled={disabled || isLoading}
        aria-busy={isLoading}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      >
        {content}
      </Comp>
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
