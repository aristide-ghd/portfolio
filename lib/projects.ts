export const projectSlugs = [
  "medical-tracking-platform",
  "ecommerce-financial-management",
] as const

export type ProjectSlug = (typeof projectSlugs)[number]

export function isProjectSlug(value: string): value is ProjectSlug {
  return (projectSlugs as readonly string[]).includes(value)
}
