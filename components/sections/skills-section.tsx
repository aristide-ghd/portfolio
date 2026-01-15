"use client"

import { useLanguage } from "@/lib/language-context"
import { AnimateOnScroll } from "@/components/animate-on-scroll"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { useEffect, useState } from "react"

const skills = {
  frontend: [
    { name: "React", level: 95 },
    { name: "TypeScript", level: 90 },
    { name: "Next.js", level: 90 },
    { name: "Tailwind CSS", level: 95 },
    { name: "Vue.js", level: 75 },
  ],
  backend: [
    { name: "Node.js", level: 90 },
    { name: "Express.js", level: 80 },
    { name: "MongoDB", level: 85 },
    { name: "MySQL", level: 80 },
    { name: "REST APIs", level: 95 },
  ],
  tools: [
    { name: "Git", level: 80 },
    { name: "Docker", level: 20 },
    { name: "GitHub", level: 75 },
    { name: "Vercel", level: 80 },
    { name: "Render", level: 80 },
  ],
}

function SkillBar({ name, level, delay = 0 }: { name: string; level: number; delay?: number }) {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>()
  const [animatedLevel, setAnimatedLevel] = useState(0)

  useEffect(() => {
    if (isVisible) {
      const timeout = setTimeout(() => {
        setAnimatedLevel(level)
      }, delay)
      return () => clearTimeout(timeout)
    }
  }, [isVisible, level, delay])

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-foreground">{name}</span>
        <span className="text-xs text-muted-foreground">{level}%</span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${animatedLevel}%` }}
        />
      </div>
    </div>
  )
}

export function SkillsSection() {
  const { t } = useLanguage()

  return (
    <section id="skills" className="py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll animation="fade-up">
          <div className="text-center mb-16">
            <p className="text-primary font-mono text-sm tracking-wider uppercase mb-2">{t.skills.label}</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">{t.skills.title}</h2>
          </div>
        </AnimateOnScroll>

        <div className="grid md:grid-cols-3 gap-8">
          <AnimateOnScroll animation="fade-up" delay={0}>
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px flex-1 bg-border" />
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                  {t.skills.frontend}
                </h3>
                <div className="h-px flex-1 bg-border" />
              </div>
              <div className="space-y-4">
                {skills.frontend.map((skill, i) => (
                  <SkillBar key={skill.name} {...skill} delay={i * 100} />
                ))}
              </div>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll animation="fade-up" delay={100}>
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px flex-1 bg-border" />
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                  {t.skills.backend}
                </h3>
                <div className="h-px flex-1 bg-border" />
              </div>
              <div className="space-y-4">
                {skills.backend.map((skill, i) => (
                  <SkillBar key={skill.name} {...skill} delay={i * 100} />
                ))}
              </div>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll animation="fade-up" delay={200}>
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px flex-1 bg-border" />
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                  {t.skills.tools}
                </h3>
                <div className="h-px flex-1 bg-border" />
              </div>
              <div className="space-y-4">
                {skills.tools.map((skill, i) => (
                  <SkillBar key={skill.name} {...skill} delay={i * 100} />
                ))}
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  )
}
