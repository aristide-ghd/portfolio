import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const linkVariants = cva(
  "inline-flex items-center gap-1.5 rounded-sm font-medium underline-offset-4 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "text-primary hover:text-primary/80 hover:underline",
        subtle:
          "text-muted-foreground hover:text-foreground hover:underline",
        inherit: "text-inherit hover:text-primary",
      },
      size: {
        default: "text-small",
        lg: "text-body",
        sm: "text-caption",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
)

function Link({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"a"> &
  VariantProps<typeof linkVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "a"

  return (
    <Comp
      data-slot="link"
      className={cn(linkVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { Link, linkVariants }
