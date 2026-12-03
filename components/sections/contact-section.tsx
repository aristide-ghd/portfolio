"use client"

import { useState, type FormEvent } from "react"
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
  type LucideIcon,
} from "lucide-react"

import { AnimateOnScroll } from "@/components/animate-on-scroll"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/container"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Section, SectionHeader } from "@/components/ui/section"
import { Textarea } from "@/components/ui/textarea"
import { useLanguage } from "@/lib/language-context"

type SubmitStatus = "idle" | "sending" | "success" | "error"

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

export function ContactSection() {
  const [status, setStatus] = useState<SubmitStatus>("idle")
  const [errorMessage, setErrorMessage] = useState("")
  const { t } = useLanguage()

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const form = event.currentTarget
    const formData = new FormData(form)
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
      website: formData.get("website"),
    }

    setStatus("sending")
    setErrorMessage("")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      const result = await response.json().catch(() => null)

      if (!response.ok) {
        throw new Error(result?.error || t.contact.errorMessage)
      }

      form.reset()
      setStatus("success")
    } catch (error) {
      setStatus("error")
      setErrorMessage(error instanceof Error ? error.message : t.contact.errorMessage)
    }
  }

  return (
    <Section id="contact" className="bg-surface-2/30">
      <Container>
        <SectionHeader
          eyebrow={t.contact.label}
          title={t.contact.title}
          description={t.contact.description}
          align="center"
          className="mx-auto mb-14"
        />

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <AnimateOnScroll animation="fade-right">
            <div className="space-y-3">
              <a
                href="mailto:aristidegbohaida@gmail.com"
                className="card-surface flex items-center gap-4 p-4 transition-colors hover:border-primary/40"
              >
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Mail className="size-5" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-caption text-muted-foreground">{t.contact.email}</span>
                  <span className="block truncate text-small font-medium text-foreground">
                    aristidegbohaida@gmail.com
                  </span>
                </span>
              </a>

              <div className="card-surface flex items-center gap-4 p-4">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <MapPin className="size-5" aria-hidden />
                </span>
                <span>
                  <span className="block text-caption text-muted-foreground">
                    {t.contact.location}
                  </span>
                  <span className="block text-small font-medium text-foreground">
                    {t.contact.locationValue}
                  </span>
                </span>
              </div>

              <div className="card-surface space-y-3 p-4">
                <p className="eyebrow">{t.contact.connect}</p>
                <div className="flex flex-wrap gap-2">
                  {socialLinks.map(({ label, href, icon: Icon, external }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="inline-flex size-10 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
                    >
                      <Icon className="size-4" aria-hidden />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll animation="fade-left">
            <form onSubmit={handleSubmit} className="card-surface space-y-6 p-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">{t.contact.name}</Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder={t.contact.namePlaceholder}
                    autoComplete="name"
                    minLength={2}
                    maxLength={100}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">{t.contact.emailLabel}</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder={t.contact.emailPlaceholder}
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject">{t.contact.subject}</Label>
                <Input
                  id="subject"
                  name="subject"
                  placeholder={t.contact.subjectPlaceholder}
                  minLength={2}
                  maxLength={200}
                  required
                />
              </div>

              {/* Honeypot — hidden from humans and assistive technologies */}
              <div className="hidden" aria-hidden="true">
                <Label htmlFor="website">Website</Label>
                <Input id="website" name="website" tabIndex={-1} autoComplete="off" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">{t.contact.message}</Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder={t.contact.messagePlaceholder}
                  rows={5}
                  minLength={10}
                  maxLength={5000}
                  required
                  className="resize-none"
                />
              </div>

              {status === "success" ? (
                <p
                  role="status"
                  className="flex items-start gap-2 rounded-md border border-primary/30 bg-primary/10 px-3 py-2 text-small text-foreground"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                  {t.contact.successMessage}
                </p>
              ) : null}

              {status === "error" ? (
                <p
                  role="alert"
                  className="flex items-start gap-2 rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-small text-destructive"
                >
                  <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
                  {errorMessage || t.contact.errorMessage}
                </p>
              ) : null}

              <Button type="submit" size="lg" className="w-full gap-2" disabled={status === "sending"}>
                {status === "sending" ? (
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden />
                    {t.contact.sending}
                  </>
                ) : (
                  <>
                    {t.contact.send}
                    <Send className="size-4" aria-hidden />
                  </>
                )}
              </Button>
            </form>
          </AnimateOnScroll>
        </div>
      </Container>
    </Section>
  )
}
