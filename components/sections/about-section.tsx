"use client"

import { Code2, Lightbulb, Users } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { AnimateOnScroll } from "@/components/animate-on-scroll"

export function AboutSection() {
  const { t } = useLanguage()

  return (
    <section id="about" className="py-24 bg-muted/30 overflow-x-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <AnimateOnScroll animation="fade-right">
            <div className="space-y-6">
              <div className="space-y-2">
                <p className="text-primary font-mono text-sm tracking-wider uppercase">{t.about.label}</p>
                <h2 className="text-3xl sm:text-4xl font-bold text-foreground">{t.about.title}</h2>
              </div>

              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>{t.about.p1}</p>
                <p>{t.about.p2}</p>
                <p>{t.about.p3}</p>
              </div>
            </div>
          </AnimateOnScroll>

          <div className="grid gap-6">
            <AnimateOnScroll animation="fade-left" delay={0}>
              <div className="flex gap-4 p-6 rounded-lg bg-card border border-border hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 group">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Code2 className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{t.about.cleanCode}</h3>
                  <p className="text-sm text-muted-foreground">{t.about.cleanCodeDesc}</p>
                </div>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll animation="fade-left" delay={100}>
              <div className="flex gap-4 p-6 rounded-lg bg-card border border-border hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 group">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Lightbulb className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{t.about.problemSolver}</h3>
                  <p className="text-sm text-muted-foreground">{t.about.problemSolverDesc}</p>
                </div>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll animation="fade-left" delay={200}>
              <div className="flex gap-4 p-6 rounded-lg bg-card border border-border hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 group">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{t.about.teamPlayer}</h3>
                  <p className="text-sm text-muted-foreground">{t.about.teamPlayerDesc}</p>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </div>
    </section>
  )
}
