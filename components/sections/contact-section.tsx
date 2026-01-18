"use client"

import type React from "react"

import { useState } from "react"
import { Github, Linkedin, Mail, Send, MapPin } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useLanguage } from "@/lib/language-context"
import { AnimateOnScroll } from "@/components/animate-on-scroll"
import { cn } from "@/lib/utils"

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { t } = useLanguage()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
      website: formData.get("website"), // Honeypot
    }

    const promise = fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }).then(async (response) => {
      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Une erreur est survenue")
      }
      return response.json()
    })

    toast.promise(promise, {
      loading: "Envoi du message...",
      success: (data) => {
        ; (e.target as HTMLFormElement).reset()
        return data.message || "Message envoyé avec succès !"
      },
      error: (err) => err.message || "Une erreur est survenue.",
    })

    try {
      await promise
    } catch (error) {
      console.error("Form submission error:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-24 bg-muted/30 overflow-x-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll animation="fade-up">
          <div className="text-center mb-16">
            <p className="text-primary font-mono text-sm tracking-wider uppercase mb-2">{t.contact.label}</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">{t.contact.title}</h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">{t.contact.description}</p>
          </div>
        </AnimateOnScroll>

        <div className="grid lg:grid-cols-2 gap-12">
          <AnimateOnScroll animation="fade-right">
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="flex items-center gap-4 p-4 -m-4 rounded-lg hover:bg-muted transition-colors">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{t.contact.email}</p>
                    <a href="mailto:aristidegbohaida@gmail.com" className="text-foreground hover:text-primary transition-colors">
                      aristidegbohaida@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 -m-4 rounded-lg hover:bg-muted transition-colors">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{t.contact.location}</p>
                    <p className="text-foreground">{t.contact.locationValue}</p>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-border">
                <p className="text-sm text-muted-foreground mb-4">{t.contact.connect}</p>
                <div className="flex gap-4">
                  <a
                    href="https://github.com/aristide-ghd"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-lg bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 hover:scale-110 transition-all duration-200"
                  >
                    <Github className="h-5 w-5" />
                  </a>
                  <a
                    href="https://linkedin.com/in/aristide-gbohaida"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-lg bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 hover:scale-110 transition-all duration-200"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                  <a
                    href="mailto:aristidegbohaida@gmail.com"
                    className="w-12 h-12 rounded-lg bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 hover:scale-110 transition-all duration-200"
                  >
                    <Mail className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll animation="fade-left">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">{t.contact.name}</Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder={t.contact.namePlaceholder}
                    required
                    className="focus:border-primary transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">{t.contact.emailLabel}</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder={t.contact.emailPlaceholder}
                    required
                    className="focus:border-primary transition-colors"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">{t.contact.subject}</Label>
                <Input
                  id="subject"
                  name="subject"
                  placeholder={t.contact.subjectPlaceholder}
                  required
                  className="focus:border-primary transition-colors"
                />
              </div>

              {/* Honeypot field - hidden from humans */}
              <div style={{ display: "none" }} aria-hidden="true">
                <Input id="website" name="website" tabIndex={-1} autoComplete="off" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">{t.contact.message}</Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder={t.contact.messagePlaceholder}
                  rows={5}
                  required
                  className="focus:border-primary transition-colors resize-none"
                />
              </div>



              <Button
                type="submit"
                size="lg"
                className="w-full gap-2 hover:scale-[1.02] transition-transform"
                disabled={isSubmitting}
              >
                {isSubmitting ? t.contact.sending : t.contact.send}
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  )
}
