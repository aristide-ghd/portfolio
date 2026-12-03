"use client"

import { ArrowLeft, Check } from "lucide-react"

import { Footer } from "@/components/footer"
import { Container } from "@/components/ui/container"
import { Link } from "@/components/ui/link"
import { Separator } from "@/components/ui/separator"
import { TechBadge } from "@/components/ui/tech-badge"
import { useLanguage } from "@/lib/language-context"
import type { ProjectSlug } from "@/lib/projects"

export function ProjectDetail({ slug }: { slug: ProjectSlug }) {
  const { t } = useLanguage()
  const project = t.projects.items.find((item) => item.slug === slug)

  if (!project) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-foreground focus:ring-2 focus:ring-ring"
      >
        {t.common.skipToContent}
      </a>

      <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
        <Container className="flex h-16 items-center justify-between">
          <a href="/" className="text-xl font-bold tracking-tight text-foreground">
            AG<span className="text-primary">.</span>
          </a>
          <Link href="/#projects" variant="subtle">
            <ArrowLeft className="size-3.5" />
            {t.projects.backToProjects}
          </Link>
        </Container>
      </header>

      <main id="main-content" className="pb-24 pt-8">
        <Container size="md" className="max-w-3xl py-16">
          <div className="space-y-4">
            <TechBadge>{project.category}</TechBadge>
            <h1 className="text-balance text-h1 font-bold text-foreground">
              {project.title}
            </h1>
            <p className="text-body-lg text-muted-foreground">{project.summary}</p>
          </div>

          <div className="mt-8 grid gap-6 rounded-xl border border-border bg-surface-2/30 p-6 sm:grid-cols-2">
            <div className="space-y-1">
              <p className="eyebrow">{t.projects.role}</p>
              <p className="text-small text-foreground">{project.role}</p>
            </div>
            <div className="space-y-2">
              <p className="eyebrow">{t.projects.stack}</p>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <TechBadge key={tech}>{tech}</TechBadge>
                ))}
              </div>
            </div>
          </div>

          <Separator className="my-10" />

          <div className="space-y-10">
            <section className="space-y-3">
              <h2 className="text-h3 font-semibold text-foreground">
                {t.projects.overview}
              </h2>
              <p className="text-body text-muted-foreground">{project.description}</p>
            </section>

            <section className="space-y-3">
              <h2 className="text-h3 font-semibold text-foreground">
                {t.projects.context}
              </h2>
              <p className="text-body text-muted-foreground">{project.context}</p>
            </section>

            <section className="space-y-3">
              <h2 className="text-h3 font-semibold text-foreground">
                {t.projects.contributions}
              </h2>
              <ul className="space-y-2">
                {project.contributions.map((contribution) => (
                  <li
                    key={contribution}
                    className="flex items-start gap-2 text-body text-muted-foreground"
                  >
                    <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden />
                    <span>{contribution}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-h3 font-semibold text-foreground">{t.projects.note}</h2>
              <p className="text-small text-muted-foreground">{project.note}</p>
            </section>
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  )
}
