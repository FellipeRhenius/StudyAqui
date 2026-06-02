import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold font-display transition-colors",
  {
    variants: {
      variant: {
        default:  "bg-brand-100 text-brand-dark",
        success:  "bg-success-light text-green-700",
        warning:  "bg-warning-light text-amber-700",
        error:    "bg-error-light text-red-700",
        gray:     "bg-surface text-text-secondary border border-surface-border",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
