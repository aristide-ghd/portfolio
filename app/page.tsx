import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/sections/hero-section"
import { AboutSection } from "@/components/sections/about-section"
import { SkillsSection } from "@/components/sections/skills-section"
import { ProjectsSection } from "@/components/sections/projects-section"
import { ExperienceSection } from "@/components/sections/experience-section"
import { ContactSection } from "@/components/sections/contact-section"
import { Footer } from "@/components/footer"
import { ScrollProgress } from "@/components/scroll-progress"
import { BackToTop } from "@/components/back-to-top"

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Aristide GBOHAÏDA",
  jobTitle: "Node.js Backend Developer",
  email: "mailto:aristidegbohaida@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Abomey-Calavi",
    addressCountry: "BJ",
  },
  sameAs: [
    "https://github.com/aristide-ghd",
    "https://www.linkedin.com/in/aristide-gbohaida",
  ],
}

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <ScrollProgress />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
