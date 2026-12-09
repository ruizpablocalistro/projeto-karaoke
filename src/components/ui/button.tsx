import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold tracking-tight transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] focus-visible:ring-offset-2 focus-visible:ring-offset-black disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        gold: "bg-gradient-to-r from-[#FFC400] via-[#FFD700] to-[#FFC400] text-black shadow-[0_0_28px_rgba(255,196,0,0.35)] hover:shadow-[0_0_44px_rgba(255,215,0,0.58)] hover:brightness-105",
        cyan: "bg-gradient-to-r from-[#00CFFF] to-[#00E5FF] text-black shadow-[0_0_28px_rgba(0,229,255,0.32)] hover:shadow-[0_0_42px_rgba(0,229,255,0.55)] hover:brightness-105",
        outline:
          "border border-white/20 bg-white/[0.04] text-white backdrop-blur-md hover:border-[#00E5FF]/60 hover:bg-[#00E5FF]/10 hover:text-white hover:shadow-[0_0_24px_rgba(0,229,255,0.2)]",
        ghost:
          "text-[#E2E2E2] hover:bg-white/[0.08] hover:text-white",
      },
      size: {
        default: "h-11 px-6 py-2.5",
        sm: "h-9 px-4 text-xs",
        lg: "h-13 px-8 text-base",
        icon: "h-10 w-10 rounded-full",
      },
    },
    defaultVariants: {
      variant: "gold",
      size: "default",
    },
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
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
