import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold font-display transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-brand text-white shadow-btn hover:bg-brand-dark hover:-translate-y-px active:translate-y-0",
        outline:
          "border border-surface-border bg-white text-text-primary hover:bg-surface-hover hover:border-brand/30",
        ghost:
          "text-text-secondary hover:bg-surface-hover hover:text-text-primary",
        danger:
          "bg-error text-white hover:bg-red-600",
        success:
          "bg-success text-white hover:bg-green-600",
      },
      size: {
        sm:      "h-8  px-3 text-xs rounded-lg",
        default: "h-10 px-5",
        lg:      "h-12 px-6 text-base rounded-xl",
        icon:    "h-9  w-9 rounded-lg",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp ref={ref} className={cn(buttonVariants({ variant, size, className }))} {...props} />;
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
