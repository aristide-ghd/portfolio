import * as React from "react"

import { cn } from "@/lib/utils"

function TechBadge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="tech-badge"
      className={cn(
        "inline-flex w-fit items-center gap-1 rounded-md border border-border-strong/60 bg-surface-2/60 px-2 py-0.5 font-mono text-caption font-medium whitespace-nowrap text-foreground/80 transition-colors hover:border-primary/40 hover:text-foreground",
        className,
      )}
      {...props}
    />
  )
}

export { TechBadge }
