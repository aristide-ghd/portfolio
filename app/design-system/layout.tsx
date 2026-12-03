import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Design System — Aristide GBOHAÏDA",
  description:
    "Prévisualisation interne des tokens et composants du design system du portfolio.",
  robots: {
    index: false,
    follow: false,
  },
}

export default function DesignSystemLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children
}
