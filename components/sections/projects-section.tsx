"use client"

import { ArrowRight } from "lucide-react"

import { AnimateOnScroll } from "@/components/animate-on-scroll"
import { Container } from "@/components/ui/container"
import { Link } from "@/components/ui/link"
import { Section, SectionHeader } from "@/components/ui/section"
import { TechBadge } from "@/components/ui/tech-badge"
import { useLanguage } from "@/lib/language-context"

export function ProjectsSection() {
  const { t } = useLanguage()

  return (
    <Section id="projects" className="bg-surface-2/30">
      <Container>
        <SectionHeader
          eyebrow={t.projects.label}
          title={t.projects.title}
          description={t.projects.description}
          align="center"
          className="mx-auto mb-14"
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {t.projects.items.map((project, index) => (
            <AnimateOnScroll
              key={project.slug}
              animation="fade-up"
              delay={index * 100}
              className="h-full"
            >
              <article className="card-surface flex h-full flex-col overflow-hidden">
                <div className="relative flex h-40 items-end justify-between overflow-hidden border-b border-border bg-surface-2/50 p-6">
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:2.5rem_2.5rem] opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent)]"
                  />
                  <p className="relative font-mono text-caption uppercase tracking-[0.18em] text-muted-foreground">
                    {project.category}
                  </p>
                  <span
                    aria-hidden
                    className="relative font-mono text-5xl font-bold text-primary/20"
                  >
                    0{index + 1}
                  </span>
                </div>

                <div className="flex flex-1 flex-col gap-4 p-6">
                  <div className="space-y-2">
                    <h3 className="text-h4 font-semibold text-foreground">{project.title}</h3>
                    <p className="text-small text-muted-foreground">{project.summary}</p>
                  </div>

                  <p className="text-small text-muted-foreground">
                    <span className="font-medium text-foreground">{t.projects.role} :</span>{" "}
                    {project.role}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <TechBadge key={tech}>{tech}</TechBadge>
                    ))}
                  </div>

                  <div className="mt-auto pt-2">
                    <Link href={`/projects/${project.slug}`}>
                      {t.projects.viewCaseStudy}
                      <ArrowRight className="size-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            </AnimateOnScroll>
          ))}
        </div>
      </Container>
    </Section>
  )
}
