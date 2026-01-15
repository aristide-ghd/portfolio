"use client"

import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/lib/language-context"
import { AnimateOnScroll } from "@/components/animate-on-scroll"

const techStacks = [
  ["React", "Node.js", "AWS", "PostgreSQL"],
  ["Vue.js", "Python", "Docker", "MongoDB"],
  ["React", "TypeScript", "SCSS", "GraphQL"],
  ["JavaScript", "PHP", "WordPress", "Git"],
]

export function ExperienceSection() {
  const { t } = useLanguage()

  return (
    <section id="experience" className="py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll animation="fade-up">
          <div className="text-center mb-16">
            <p className="text-primary font-mono text-sm tracking-wider uppercase mb-2">{t.experience.label}</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">{t.experience.title}</h2>
          </div>
        </AnimateOnScroll>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

          <div className="space-y-12">
            {t.experience.items.map((exp, index) => (
              <AnimateOnScroll key={index} animation={index % 2 === 0 ? "fade-right" : "fade-left"} delay={index * 100}>
                <div className={`relative grid md:grid-cols-2 gap-8 ${index % 2 === 0 ? "md:text-right" : ""}`}>
                  <div className="absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-primary rounded-full -translate-x-1 md:-translate-x-1.5 ring-4 ring-background">
                    <div className="absolute inset-0 bg-primary rounded-full animate-ping opacity-25" />
                  </div>

                  <div
                    className={`pl-8 md:pl-0 ${index % 2 === 0 ? "md:pr-12" : "md:col-start-2 md:pl-12 md:text-left"}`}
                  >
                    <div className="space-y-3 p-4 -m-4 rounded-lg hover:bg-muted/50 transition-colors">
                      <span className="text-sm text-muted-foreground font-mono">{exp.period}</span>
                      <h3 className="text-xl font-semibold text-foreground">{exp.title}</h3>
                      <p className="text-primary font-medium">{exp.company}</p>
                      <p className="text-muted-foreground text-sm leading-relaxed">{exp.description}</p>
                      <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                        {techStacks[index].map((tech) => (
                          <Badge key={tech} variant="secondary" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
