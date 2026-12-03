"use client"

import { Github, Linkedin, Mail } from "lucide-react"
import { usePathname } from "next/navigation"

import { Container } from "@/components/ui/container"
import { Link } from "@/components/ui/link"
import { Separator } from "@/components/ui/separator"
import { useLanguage } from "@/lib/language-context"

const navKeys = ["home", "about", "skills", "projects", "experience", "contact"] as const

export function Footer() {
  const { t } = useLanguage()
  const pathname = usePathname()
  const year = new Date().getFullYear()

  const hrefFor = (id: string) => (pathname === "/" ? `#${id}` : `/#${id}`)

  return (
    <footer className="border-t border-border bg-surface-2/30">
      <Container className="py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="space-y-3">
            <a href="/" className="text-xl font-bold tracking-tight text-foreground">
              AG<span className="text-primary">.</span>
            </a>
            <p className="text-small text-muted-foreground">{t.footer.tagline}</p>
          </div>

          <nav aria-label={t.footer.navigation} className="space-y-3">
            <p className="eyebrow">{t.footer.navigation}</p>
            <ul className="space-y-2">
              {navKeys.map((key) => (
                <li key={key}>
                  <Link href={hrefFor(key)} variant="subtle">
                    {t.nav[key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-3">
            <p className="eyebrow">{t.footer.connect}</p>
            <ul className="space-y-2">
              <li>
                <Link
                  href="https://github.com/aristide-ghd"
                  variant="subtle"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="size-3.5" aria-hidden />
                  GitHub
                </Link>
              </li>
              <li>
                <Link
                  href="https://www.linkedin.com/in/aristide-gbohaida"
                  variant="subtle"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="size-3.5" aria-hidden />
                  LinkedIn
                </Link>
              </li>
              <li>
                <Link href="mailto:aristidegbohaida@gmail.com" variant="subtle">
                  <Mail className="size-3.5" aria-hidden />
                  Email
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-caption text-muted-foreground">
            © {year} Aristide GBOHAÏDA. {t.footer.rights}
          </p>
          <p className="text-caption text-muted-foreground">{t.footer.builtWith}</p>
        </div>
      </Container>
    </footer>
  )
}
