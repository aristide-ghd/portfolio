"use client"

import { Check } from "lucide-react"

import { AnimateOnScroll } from "@/components/animate-on-scroll"
import { Container } from "@/components/ui/container"
import { Section, SectionHeader } from "@/components/ui/section"
import { TechBadge } from "@/components/ui/tech-badge"
import { useLanguage } from "@/lib/language-context"

export function ExperienceSection() {
  const { t } = useLanguage()

  return (
    <Section id="experience">
      <Container>
        <SectionHeader
          eyebrow={t.experience.label}
          title={t.experience.title}
          align="center"
          className="mx-auto mb-14"
        />

        <div className="mx-auto max-w-3xl space-y-10">
          {t.experience.items.map((experience, index) => (
            <AnimateOnScroll key={`${experience.company}-${index}`} animation="fade-up">
              <article className="relative border-l border-border pl-6 sm:pl-8">
                <span
                  aria-hidden
                  className="absolute -left-[5px] top-1.5 size-2.5 rounded-full bg-primary ring-4 ring-background"
                />

                <div className="space-y-5">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="text-h3 font-semibold text-foreground">{experience.title}</h3>
                      {experience.period ? (
                        <span className="font-mono text-small text-muted-foreground">
                          {experience.period}
                        </span>
                      ) : null}
                    </div>
                    <p className="text-small font-medium text-primary">
                      {experience.company}{" "}
                      <span className="text-muted-foreground">· {experience.subtitle}</span>
                    </p>
                  </div>

                  <p className="text-body text-muted-foreground">{experience.description}</p>

                  <ul className="grid gap-2 sm:grid-cols-2">
                    {experience.contributions.map((contribution) => (
                      <li
                        key={contribution}
                        className="flex items-start gap-2 text-small text-muted-foreground"
                      >
                        <Check className="mt-0.5 size-3.5 shrink-0 text-primary" aria-hidden />
                        <span>{contribution}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {experience.tech.map((tech) => (
                      <TechBadge key={tech}>{tech}</TechBadge>
                    ))}
                  </div>

                  {experience.note ? (
                    <p className="text-caption text-muted-foreground">{experience.note}</p>
                  ) : null}
                </div>
              </article>
            </AnimateOnScroll>
          ))}
        </div>
      </Container>
    </Section>
  )
}
