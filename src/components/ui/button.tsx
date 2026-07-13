import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import type { VariantProps } from "class-variance-authority"
import { cva } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex max-w-full items-center justify-center gap-2 whitespace-normal break-words rounded-sm text-center font-sora text-xs font-semibold uppercase tracking-[0.14em] ring-offset-[#0f1b3d] transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b6fa0] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 sm:text-sm sm:tracking-[0.18em] [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-[#3b6fa0] text-white hover:bg-[#1e3a5f]",
        primary: "bg-[#3b6fa0] text-white hover:bg-[#1e3a5f] shadow-[0_16px_42px_rgba(59,111,160,0.18)]",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border border-[#e8edf3]/30 bg-transparent text-[#e8edf3] hover:bg-white hover:text-[#0f1b3d]",
        secondary:
          "border border-[#3b6fa0]/30 bg-[#0d1835] text-[#e8edf3] hover:border-[#3b6fa0]/60 hover:bg-[#1e3a5f]/50",
        ghost: "text-[#e8edf3]/75 hover:bg-[#e8edf3]/10 hover:text-white",
        link: "font-manrope normal-case tracking-normal text-[#3b6fa0] underline-offset-4 hover:text-white hover:underline",
        light: "border border-white/35 bg-white text-[#0f1b3d] hover:bg-[#e8edf3]",
      },
      size: {
        default: "min-h-12 px-5 py-3 sm:px-6",
        sm: "min-h-10 px-4 text-xs",
        lg: "min-h-14 px-6 py-3 sm:px-8",
        icon: "h-11 w-11 tracking-normal",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
