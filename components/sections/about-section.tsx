"use client"

import { Boxes, ShieldCheck, Wrench, Workflow, type LucideIcon } from "lucide-react"

import { AnimateOnScroll } from "@/components/animate-on-scroll"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Container } from "@/components/ui/container"
import { Section, SectionHeader } from "@/components/ui/section"
import { useLanguage } from "@/lib/language-context"

const valueIcons: LucideIcon[] = [Boxes, Workflow, ShieldCheck, Wrench]

export function AboutSection() {
  const { t } = useLanguage()

  return (
    <Section id="about" className="bg-surface-2/30">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <AnimateOnScroll animation="fade-right">
            <div className="space-y-6">
              <SectionHeader eyebrow={t.about.label} title={t.about.title} />
              <div className="space-y-4 text-body text-muted-foreground">
                <p>{t.about.p1}</p>
                <p>{t.about.p2}</p>
                <p>{t.about.p3}</p>
              </div>
            </div>
          </AnimateOnScroll>

          <div className="grid gap-4 sm:grid-cols-2">
            {t.about.values.map((value, index) => {
              const Icon = valueIcons[index] ?? Boxes
              return (
                <AnimateOnScroll
                  key={value.title}
                  animation="fade-left"
                  delay={index * 80}
                  className="h-full"
                >
                  <Card className="h-full bg-card/80">
                    <CardHeader>
                      <div className="mb-2 inline-flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Icon className="size-5" />
                      </div>
                      <CardTitle>{value.title}</CardTitle>
                      <CardDescription>{value.description}</CardDescription>
                    </CardHeader>
                  </Card>
                </AnimateOnScroll>
              )
            })}
          </div>
        </div>
      </Container>
    </Section>
  )
}
