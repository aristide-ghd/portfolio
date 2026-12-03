"use client"

import { ArrowRight, Download, Github, Linkedin, Mail, type LucideIcon } from "lucide-react"

import { AnimateOnScroll } from "@/components/animate-on-scroll"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/container"
import { TechBadge } from "@/components/ui/tech-badge"
import { useLanguage } from "@/lib/language-context"

interface SocialLink {
  label: string
  href: string
  icon: LucideIcon
  external?: boolean
}

const socialLinks: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/aristide-ghd", icon: Github, external: true },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/aristide-gbohaida",
    icon: Linkedin,
    external: true,
  },
  { label: "Email", href: "mailto:aristidegbohaida@gmail.com", icon: Mail },
]

export function HeroSection() {
  const { t } = useLanguage()

  return (
    <section id="home" className="relative flex min-h-svh items-center overflow-hidden pt-16">
      {/* Subtle engineering grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-[0.35] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)]"
      />

      <Container className="relative z-10 py-20 sm:py-24 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <AnimateOnScroll animation="fade-right">
            <div className="space-y-8">
              <div className="space-y-5">
                <p className="eyebrow">{t.hero.role}</p>
                <h1 className="text-balance text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                  {t.hero.name}
                </h1>
                <p className="max-w-xl text-body-lg text-muted-foreground">
                  {t.hero.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {t.hero.domains.map((domain) => (
                  <TechBadge key={domain}>{domain}</TechBadge>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg" className="gap-2">
                  <a href="#projects">
                    {t.hero.viewProjects}
                    <ArrowRight className="size-4" />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg" className="gap-2">
                  <a href="/cv.pdf" download>
                    <Download className="size-4" />
                    {t.hero.downloadCV}
                  </a>
                </Button>
                <Button asChild variant="ghost" size="lg">
                  <a href="#contact">{t.hero.contactMe}</a>
                </Button>
              </div>

              <div className="flex items-center gap-1 border-t border-border pt-6">
                {socialLinks.map(({ label, href, icon: Icon, external }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="inline-flex size-10 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-surface-2 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
                  >
                    <Icon className="size-5" />
                  </a>
                ))}
              </div>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll
            animation="fade-left"
            delay={150}
            className="order-first flex justify-center lg:order-none"
          >
            <div className="relative">
              <div
                aria-hidden
                className="absolute -inset-3 rounded-full bg-primary/10 blur-2xl"
              />
              <div className="relative size-60 overflow-hidden rounded-full border border-border bg-surface-2 sm:size-72 lg:size-80">
                <img
                  src="/aristide-gbohaida.jpg"
                  alt="Aristide GBOHAÏDA"
                  width={320}
                  height={320}
                  loading="eager"
                  fetchPriority="high"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </Container>
    </section>
  )
}
