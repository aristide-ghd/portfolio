"use client"

import { ExternalLink, Github, ChevronDown, ChevronUp } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/lib/language-context"
import { AnimateOnScroll } from "@/components/animate-on-scroll"

const projectsData = [
  {
    image: "/b-easy-enhanced-white.png",
    imageClassName: "object-contain bg-white p-2",
    tech: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    liveUrl: "https://be.eurinhash.com",
    githubUrl: "https://github.com/aristide-ghd/boutique_easy",
  },
  {
    image: "/focus-tache.png",
    imageClassName: "object-contain bg-black/75 p-2",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://managertask.vercel.app/",
    githubUrl: "https://github.com/aristide-ghd/focus-tache",
  },
  {
    image: "/linkly.png",
    imageClassName: "object-contain bg-black/75 p-2",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB"],
    liveUrl: "https://linkurl.vercel.app",
    githubUrl: "https://github.com/aristide-ghd/linkly",
  },
  {
    image: "/capemploi_white.png",
    imageClassName: "object-contain bg-white p-2",
    tech: ["Next.js", "TypeScript", "MongoDB", "Tailwind CSS"],
    liveUrl: "https://capemploi.vercel.app/",
    githubUrl: "https://github.com/aristide-ghd/capemploi",
  },
  {
    image: "/social-media-app-dark-theme.png",
    imageClassName: "object-contain bg-[#1F1F1F] p-4",
    tech: ["React Native", "Firebase", "Redux"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
  {
    image: "/fitness-tracker-dark-theme.png",
    imageClassName: "object-contain bg-[#0F0F0F] p-4",
    tech: ["Flutter", "Dart", "Google Fit API"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
  {
    image: "/recipe-finder-dark-theme.png",
    imageClassName: "object-contain bg-[#121212] p-4",
    tech: ["Vue.js", "Nuxt", "Spoonacular API"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
  {
    image: "/weather-dashboard-dark-theme.png",
    imageClassName: "object-contain bg-[#101014] p-4",
    tech: ["Angular", "RxJS", "OpenWeatherMap"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
]

export function ProjectsSection() {
  const { t } = useLanguage()
  const [visibleCount, setVisibleCount] = useState(4)

  const toggleProjects = () => {
    if (visibleCount >= projectsData.length) {
      setVisibleCount(4)
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
    } else {
      setVisibleCount((prev) => Math.min(prev + 4, projectsData.length))
    }
  }

  const visibleProjects = projectsData.slice(0, visibleCount)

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
          {visibleProjects.map((project, index) => {
            // Type assertion to access potential extra property safely
            const customImageClass = (project as any).imageClassName;

            return (
              <AnimateOnScroll key={index} animation="fade-up" delay={index * 100} className="h-full">
                <div className="group h-full flex flex-col bg-card rounded-lg border border-border overflow-hidden hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 transition-all duration-300">
                  <div className="aspect-video overflow-hidden bg-muted relative shrink-0">
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={t.projects.items[index].title}
                      className={`w-full h-full transition-transform duration-500 ${customImageClass ? customImageClass : "object-cover"}`}
                    />
                    <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300" />
                  </div>
                  <div className="p-6 flex flex-col flex-1 gap-4">
                    <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                      {t.projects.items[index].title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{t.projects.items[index].description}</p>
                    <div className="flex flex-wrap gap-2 mt-auto pt-4">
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
            )
          })}
        </div>

        {projectsData.length > 4 && (
          <div className="mt-12 text-center">
            <Button variant="outline" size="lg" onClick={toggleProjects} className="gap-2 min-w-[200px]">
              {visibleCount >= projectsData.length ? (
                <>
                  {t.projects.showLess}
                  <ChevronUp className="h-4 w-4" />
                </>
              ) : (
                <>
                  {t.projects.showMore}
                  <ChevronDown className="h-4 w-4" />
                </>
              )}
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
