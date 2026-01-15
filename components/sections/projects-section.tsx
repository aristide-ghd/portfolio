"use client"

import { ExternalLink, Github } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/lib/language-context"
import { AnimateOnScroll } from "@/components/animate-on-scroll"

const projectsData = [
  {
    image: "/modern-ecommerce-dashboard-dark-theme.jpg",
    tech: ["Next.js", "TypeScript", "Stripe", "PostgreSQL"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
  {
    image: "/kanban-project-management-app-dark-theme.jpg",
    tech: ["React", "Node.js", "Socket.io", "MongoDB"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
  {
    image: "/ai-writing-assistant-interface-dark-theme.jpg",
    tech: ["Next.js", "OpenAI", "Tailwind", "Vercel"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
  {
    image: "/financial-analytics-dashboard-dark-theme.jpg",
    tech: ["React", "D3.js", "Python", "FastAPI"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
]

export function ProjectsSection() {
  const { t } = useLanguage()

  return (
    <section id="projects" className="py-24 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll animation="fade-up">
          <div className="text-center mb-16">
            <p className="text-primary font-mono text-sm tracking-wider uppercase mb-2">{t.projects.label}</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">{t.projects.title}</h2>
          </div>
        </AnimateOnScroll>

        <div className="grid md:grid-cols-2 gap-8">
          {projectsData.map((project, index) => (
            <AnimateOnScroll key={index} animation="fade-up" delay={index * 100}>
              <div className="group bg-card rounded-lg border border-border overflow-hidden hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 transition-all duration-300">
                <div className="aspect-video overflow-hidden bg-muted relative">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={t.projects.items[index].title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300" />
                </div>
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                    {t.projects.items[index].title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{t.projects.items[index].description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs hover:bg-primary/20 transition-colors">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-3 pt-2">
                    <Button
                      asChild
                      size="sm"
                      variant="outline"
                      className="gap-2 bg-transparent hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
                    >
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4" />
                        {t.projects.liveDemo}
                      </a>
                    </Button>
                    <Button asChild size="sm" variant="ghost" className="gap-2 hover:bg-primary/10">
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="h-4 w-4" />
                        {t.projects.code}
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
