import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { isProjectSlug, projectSlugs } from "@/lib/projects"
import { translations } from "@/lib/translations"

import { ProjectDetail } from "./project-detail"

function humanizeSlug(slug: string) {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")
}

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params

  if (!isProjectSlug(slug)) {
    return { title: "Project not found — Aristide GBOHAÏDA" }
  }

  const project = translations.en.projects.items.find((item) => item.slug === slug)
  const title = `${project?.title ?? humanizeSlug(slug)} — Aristide GBOHAÏDA`

  return {
    title,
    description: project?.summary,
    openGraph: {
      type: "article",
      title,
      description: project?.summary,
    },
  }
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  if (!isProjectSlug(slug)) {
    notFound()
  }

  return <ProjectDetail slug={slug} />
}
