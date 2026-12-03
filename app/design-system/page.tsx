"use client"

import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import {
  AlertCircle,
  ArrowRight,
  Check,
  Download,
  Github,
  Loader2,
  Mail,
  Moon,
  Sun,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Container } from "@/components/ui/container"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Link } from "@/components/ui/link"
import { Section, SectionHeader } from "@/components/ui/section"
import { Separator } from "@/components/ui/separator"
import { TechBadge } from "@/components/ui/tech-badge"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  if (!mounted) {
    return <Button variant="outline" size="sm" disabled className="w-32" />
  }

  const isDark = theme === "dark"

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="gap-2"
    >
      {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
      Thème {isDark ? "clair" : "sombre"}
    </Button>
  )
}

function Swatch({
  name,
  token,
  className,
}: {
  name: string
  token: string
  className: string
}) {
  return (
    <div className="space-y-2">
      <div className={cn("h-16 w-full rounded-lg border border-border", className)} />
      <div>
        <p className="text-small font-medium text-foreground">{name}</p>
        <p className="font-mono text-caption text-muted-foreground">{token}</p>
      </div>
    </div>
  )
}

function Block({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <h3 className="text-h4 font-semibold text-foreground">{title}</h3>
        {description ? (
          <p className="text-small text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {children}
    </div>
  )
}

export default function DesignSystemPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Section className="border-b border-border">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-3">
              <p className="eyebrow">Modern Editorial · Engineering Portfolio</p>
              <h1 className="text-display font-bold text-foreground">Design System</h1>
              <p className="max-w-2xl text-body-lg text-muted-foreground">
                Tokens, typographie et composants fondamentaux du portfolio.
                Cette page est une prévisualisation interne, non indexée.
              </p>
            </div>
            <ThemeToggle />
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="space-y-12">
          <SectionHeader
            eyebrow="01 · Couleurs"
            title="Tokens sémantiques"
            description="Une palette sobre : surfaces bleu nuit / ivoire, accent émeraude et états fonctionnels."
          />
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
            <Swatch name="Background" token="--background" className="bg-background" />
            <Swatch name="Foreground" token="--foreground" className="bg-foreground" />
            <Swatch name="Surface" token="--surface" className="bg-surface" />
            <Swatch name="Surface 2" token="--surface-2" className="bg-surface-2" />
            <Swatch name="Primary" token="--primary" className="bg-primary" />
            <Swatch name="Secondary" token="--secondary" className="bg-secondary" />
            <Swatch name="Muted" token="--muted" className="bg-muted" />
            <Swatch name="Accent" token="--accent" className="bg-accent" />
            <Swatch name="Border" token="--border" className="bg-border" />
            <Swatch name="Border strong" token="--border-strong" className="bg-border-strong" />
            <Swatch name="Destructive" token="--destructive" className="bg-destructive" />
            <Swatch name="Success" token="--success" className="bg-success" />
          </div>
        </Container>
      </Section>

      <Section className="border-y border-border bg-surface-2/30">
        <Container className="space-y-10">
          <SectionHeader
            eyebrow="02 · Typographie"
            title="Échelle de lecture"
            description="Inter pour le texte, Geist Mono pour les étiquettes et les éléments techniques."
          />
          <div className="space-y-6">
            <div className="space-y-1">
              <p className="text-display font-bold text-foreground">Display</p>
              <p className="font-mono text-caption text-muted-foreground">text-display · 3.5rem / 1.05</p>
            </div>
            <div className="space-y-1">
              <p className="text-h1 font-bold text-foreground">Heading 1</p>
              <p className="font-mono text-caption text-muted-foreground">text-h1 · 2.5rem / 1.1</p>
            </div>
            <div className="space-y-1">
              <p className="text-h2 font-bold text-foreground">Heading 2</p>
              <p className="font-mono text-caption text-muted-foreground">text-h2 · 2rem / 1.15</p>
            </div>
            <div className="space-y-1">
              <p className="text-h3 font-semibold text-foreground">Heading 3</p>
              <p className="font-mono text-caption text-muted-foreground">text-h3 · 1.5rem / 1.25</p>
            </div>
            <div className="space-y-1">
              <p className="text-h4 font-semibold text-foreground">Heading 4</p>
              <p className="font-mono text-caption text-muted-foreground">text-h4 · 1.25rem / 1.35</p>
            </div>
            <Separator />
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-1">
                <p className="text-body-lg text-foreground">
                  Body large — Pour les introductions et les paragraphes de tête.
                </p>
                <p className="font-mono text-caption text-muted-foreground">text-body-lg · 1.125rem / 1.6</p>
              </div>
              <div className="space-y-1">
                <p className="text-body text-foreground">
                  Body — Texte de lecture courant, lisible et confortable.
                </p>
                <p className="font-mono text-caption text-muted-foreground">text-body · 1rem / 1.6</p>
              </div>
              <div className="space-y-1">
                <p className="text-small text-muted-foreground">
                  Small — Métadonnées, descriptions secondaires et aides.
                </p>
                <p className="font-mono text-caption text-muted-foreground">text-small · 0.875rem / 1.5</p>
              </div>
              <div className="space-y-1">
                <p className="eyebrow">Eyebrow label</p>
                <p className="font-mono text-caption text-muted-foreground">.eyebrow · mono uppercase</p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="space-y-10">
          <SectionHeader
            eyebrow="03 · Actions"
            title="Boutons & liens"
            description="Variantes, tailles et états interactifs définis de manière cohérente."
          />
          <div className="space-y-8">
            <Block title="Variantes">
              <div className="flex flex-wrap items-center gap-3">
                <Button>Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="link">Link</Button>
                <Button variant="destructive">Destructive</Button>
              </div>
            </Block>
            <Block title="Tailles">
              <div className="flex flex-wrap items-center gap-3">
                <Button size="sm">Small</Button>
                <Button size="default">Default</Button>
                <Button size="lg">Large</Button>
                <Button size="icon" aria-label="Télécharger">
                  <Download />
                </Button>
              </div>
            </Block>
            <Block title="États" description="Disabled, loading et focus clavier.">
              <div className="flex flex-wrap items-center gap-3">
                <Button disabled>Disabled</Button>
                <Button disabled>
                  <Loader2 className="animate-spin" />
                  Loading
                </Button>
                <Button className="gap-2">
                  Continuer
                  <ArrowRight />
                </Button>
              </div>
            </Block>
            <Block title="Liens">
              <div className="flex flex-wrap items-center gap-6">
                <Link href="#">
                  Lien principal <ArrowRight className="size-3.5" />
                </Link>
                <Link href="#" variant="subtle">
                  Lien discret
                </Link>
                <Link href="#" variant="inherit">
                  Lien hérité
                </Link>
              </div>
            </Block>
          </div>
        </Container>
      </Section>

      <Section className="border-y border-border bg-surface-2/30">
        <Container className="space-y-10">
          <SectionHeader
            eyebrow="04 · Badges"
            title="Badges & technologies"
            description="Badges d'état sobres et badges techniques en police mono."
          />
          <div className="flex flex-wrap items-center gap-3">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="destructive">Destructive</Badge>
          </div>
          <Separator />
          <div className="flex flex-wrap items-center gap-2">
            {["Node.js", "Express", "PostgreSQL", "MongoDB", "Prisma", "Mongoose", "JavaScript"].map(
              (tech) => (
                <TechBadge key={tech}>{tech}</TechBadge>
              ),
            )}
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="space-y-10">
          <SectionHeader
            eyebrow="05 · Surfaces"
            title="Cartes"
            description="Une surface sobre, bordure discrète et hiérarchie éditoriale claire."
          />
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Architecture modulaire</CardTitle>
                <CardDescription>
                  Séparation des responsabilités entre routes, services et persistance.
                </CardDescription>
              </CardHeader>
              <CardContent className="text-small text-muted-foreground">
                Les services orchestrent les règles métier, les repositories encapsulent
                l'accès aux données et les intégrations communiquent avec les services externes.
              </CardContent>
              <CardFooter className="gap-2">
                <TechBadge>Node.js</TechBadge>
                <TechBadge>Express</TechBadge>
                <TechBadge>PostgreSQL</TechBadge>
              </CardFooter>
            </Card>

            <Card className="border-primary/30 bg-primary-subtle/40">
              <CardHeader>
                <CardTitle>Bordure d'accent</CardTitle>
                <CardDescription>
                  Variante d'accent utilisée avec parcimonie pour les éléments mis en avant.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex items-center gap-2 text-small text-foreground">
                <Check className="size-4 text-primary" />
                État mis en valeur
              </CardContent>
              <CardFooter>
                <Link href="#">
                  Voir le détail <ArrowRight className="size-3.5" />
                </Link>
              </CardFooter>
            </Card>
          </div>
        </Container>
      </Section>

      <Section className="border-y border-border bg-surface-2/30">
        <Container className="space-y-10">
          <SectionHeader
            eyebrow="06 · Formulaires"
            title="Champs & états"
            description="Labels explicites, aides, focus et erreur accessibles."
          />
          <div className="grid max-w-3xl gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="ds-name">Nom</Label>
              <Input id="ds-name" placeholder="Votre nom" />
              <p className="text-caption text-muted-foreground">Texte d'aide sous le champ.</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="ds-email">Email</Label>
              <Input id="ds-email" type="email" placeholder="vous@exemple.com" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="ds-message">Message</Label>
              <Textarea id="ds-message" placeholder="Votre message" rows={4} />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="ds-error">Champ en erreur</Label>
              <Input id="ds-error" aria-invalid placeholder="exemple invalide" />
              <p role="alert" className="flex items-center gap-1.5 text-caption text-destructive">
                <AlertCircle className="size-3.5" />
                Ce champ est obligatoire.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="space-y-10">
          <SectionHeader
            eyebrow="07 · Structure"
            title="Rayons, ombres et espacements"
            description="Échelle régulière pour garder une composition cohérente."
          />

          <div className="grid gap-10 lg:grid-cols-3">
            <Block title="Rayons">
              <div className="flex flex-wrap gap-3">
                {[
                  ["sm", "rounded-sm"],
                  ["md", "rounded-md"],
                  ["lg", "rounded-lg"],
                  ["xl", "rounded-xl"],
                  ["2xl", "rounded-2xl"],
                  ["full", "rounded-full"],
                ].map(([label, radius]) => (
                  <div key={label} className="space-y-1 text-center">
                    <div className={cn("h-12 w-12 border border-border-strong bg-surface-2", radius)} />
                    <p className="font-mono text-caption text-muted-foreground">{label}</p>
                  </div>
                ))}
              </div>
            </Block>

            <Block title="Ombres">
              <div className="flex flex-wrap gap-3">
                {["shadow-sm", "shadow-soft", "shadow-lg", "shadow-glow"].map((shadow) => (
                  <div key={shadow} className="space-y-1 text-center">
                    <div className={cn("h-12 w-20 rounded-lg bg-card", shadow)} />
                    <p className="font-mono text-caption text-muted-foreground">{shadow}</p>
                  </div>
                ))}
              </div>
            </Block>

            <Block title="Espacements">
              <div className="space-y-2">
                {[1, 2, 4, 6, 8, 12, 16].map((step) => (
                  <div key={step} className="flex items-center gap-3">
                    <div className="h-2 rounded-full bg-primary/60" style={{ width: `${step * 4}px` }} />
                    <span className="font-mono text-caption text-muted-foreground">{step} · {step * 4}px</span>
                  </div>
                ))}
              </div>
            </Block>
          </div>

          <Separator />
          <div className="flex items-center gap-6">
            <span className="text-small text-muted-foreground">Séparateur horizontal</span>
            <div className="flex h-5 items-center gap-6">
              <span className="text-small text-muted-foreground">Un</span>
              <Separator orientation="vertical" />
              <span className="text-small text-muted-foreground">Deux</span>
              <Separator orientation="vertical" />
              <span className="text-small text-muted-foreground">Trois</span>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="border-t border-border">
        <Container>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3 text-small text-muted-foreground">
              <Mail className="size-4" />
              aristidegbohaida@gmail.com
            </div>
            <div className="flex items-center gap-4 text-small text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Github className="size-4" /> GitHub
              </span>
              <span className="flex items-center gap-1.5">
                <Download className="size-4" /> CV
              </span>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  )
}
