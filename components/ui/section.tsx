import * as React from "react"

import { cn } from "@/lib/utils"

function Section({ className, ...props }: React.ComponentProps<"section">) {
  return (
    <section
      data-slot="section"
      className={cn("scroll-mt-20 py-20 sm:py-24 lg:py-28", className)}
      {...props}
    />
  )
}

const alignStyles = {
  left: "items-start text-left",
  center: "items-center text-center",
  right: "items-end text-right",
} as const

type SectionHeaderAlign = keyof typeof alignStyles

interface SectionHeaderProps extends Omit<React.ComponentProps<"div">, "title"> {
  eyebrow?: string
  title: React.ReactNode
  description?: React.ReactNode
  align?: SectionHeaderAlign
}

function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  ...props
}: SectionHeaderProps) {
  return (
    <div
      data-slot="section-header"
      className={cn("flex max-w-2xl flex-col gap-3", alignStyles[align], className)}
      {...props}
    >
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 className="text-h2 font-bold text-foreground">{title}</h2>
      {description ? (
        <p className="text-body text-muted-foreground">{description}</p>
      ) : null}
    </div>
  )
}

export { Section, SectionHeader }
