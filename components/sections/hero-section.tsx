"use client"

import { ArrowRight, Github, Linkedin, Mail, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/language-context"
import { TypingEffect } from "@/components/typing-effect"
import { AnimateOnScroll } from "@/components/animate-on-scroll"

export function HeroSection() {
  const { t } = useLanguage()

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)] opacity-40" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <AnimateOnScroll animation="fade-right">
            <div className="space-y-8">
              <div className="space-y-4">
                <p className="text-primary font-mono text-sm tracking-wider uppercase h-6">
                  <TypingEffect texts={t.hero.typingTexts} typingSpeed={80} deletingSpeed={40} pauseDuration={2500} />
                </p>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
                  {t.hero.name}
                </h1>
                <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-lg">
                  {t.hero.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg" className="gap-2">
                  <a href="#projects">
                    {t.hero.viewProjects}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href="#contact">{t.hero.contactMe}</a>
                </Button>
                <Button asChild variant="secondary" size="lg" className="gap-2">
                  <a href="/cv.pdf" download>
                    <Download className="h-4 w-4" />
                    {t.hero.downloadCV}
                  </a>
                </Button>
              </div>

              <div className="flex items-center gap-4 pt-4">
                <a
                  href="https://github.com/aristide-ghd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary hover:scale-110 transition-all duration-200"
                >
                  <Github className="h-5 w-5" />
                  <span className="sr-only">GitHub</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/aristidegboha%C3%AFda"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary hover:scale-110 transition-all duration-200"
                >
                  <Linkedin className="h-5 w-5" />
                  <span className="sr-only">LinkedIn</span>
                </a>
                <a
                  href="mailto:aristidegbohaida@gmail.com"
                  className="text-muted-foreground hover:text-primary hover:scale-110 transition-all duration-200"
                >
                  <Mail className="h-5 w-5" />
                  <span className="sr-only">Email</span>
                </a>
              </div>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll animation="fade-left" delay={200} className="flex justify-center order-first lg:order-none">
            <div className="relative group cursor-pointer">
              <div className="absolute -inset-4 bg-primary/20 rounded-full blur-3xl group-hover:bg-primary/30 transition-all duration-500" />
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 border border-primary/20 flex items-center justify-center overflow-hidden group-hover:border-primary/40 transition-all duration-300">
                <img
                  src="/professional-developer-portrait-photo.jpg"
                  alt="Profile"
                  className="w-full h-full object-cover rounded-full opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                />
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  )
}
