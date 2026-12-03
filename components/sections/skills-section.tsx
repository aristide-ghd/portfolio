"use client"

import {
  Database,
  Server,
  ShieldCheck,
  Terminal,
  type LucideIcon,
} from "lucide-react"

import { AnimateOnScroll } from "@/components/animate-on-scroll"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Container } from "@/components/ui/container"
import { Section, SectionHeader } from "@/components/ui/section"
import { TechBadge } from "@/components/ui/tech-badge"
import { useLanguage } from "@/lib/language-context"

const domainIcons: LucideIcon[] = [Server, Database, ShieldCheck, Terminal]

export function SkillsSection() {
  const { t } = useLanguage()

  return (
    <Section id="skills">
      <Container>
        <SectionHeader
          eyebrow={t.skills.label}
          title={t.skills.title}
          description={t.skills.description}
          align="center"
          className="mx-auto mb-14"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {t.skills.domains.map((domain, index) => {
            const Icon = domainIcons[index] ?? Server
            return (
              <AnimateOnScroll
                key={domain.title}
                animation="fade-up"
                delay={index * 80}
                className="h-full"
              >
                <Card className="h-full">
                  <CardHeader>
                    <div className="mb-2 inline-flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="size-5" />
                    </div>
                    <CardTitle>{domain.title}</CardTitle>
                    <CardDescription>{domain.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="mt-auto flex flex-wrap gap-2">
                    {domain.items.map((item) => (
                      <TechBadge key={item}>{item}</TechBadge>
                    ))}
                  </CardContent>
                </Card>
              </AnimateOnScroll>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
