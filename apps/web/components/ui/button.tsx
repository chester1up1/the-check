import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-200 outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "border border-white/10 bg-[linear-gradient(135deg,rgba(255,77,184,0.95),rgba(127,123,255,0.95))] text-primary-foreground shadow-[0_16px_40px_rgba(127,123,255,0.25)] hover:scale-[1.02] hover:shadow-[0_18px_54px_rgba(255,77,184,0.34)]",
        destructive: "border border-white/10 bg-destructive text-white hover:scale-[1.02] hover:bg-destructive/90",
        outline:
          "border border-white/10 bg-white/4 text-foreground shadow-[0_10px_30px_rgba(0,0,0,0.2)] hover:scale-[1.02] hover:bg-white/8",
        secondary:
          "border border-white/10 bg-[linear-gradient(135deg,rgba(116,248,209,0.92),rgba(127,123,255,0.88))] text-secondary-foreground hover:scale-[1.02]",
        ghost: "text-foreground hover:bg-white/8 hover:text-white",
        link: "text-primary underline-offset-4 hover:underline"
      },
      size: {
        default: "h-11 px-5 py-2",
        xs: "h-7 px-3 text-xs",
        sm: "h-9 px-4",
        lg: "h-12 px-6 text-base",
        icon: "size-11"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : "button";

  return <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

export { Button, buttonVariants };
