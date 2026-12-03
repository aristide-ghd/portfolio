"use client"

import { useLanguage } from "@/lib/language-context"
import { cn } from "@/lib/utils"

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage()

  return (
    <div
      role="group"
      aria-label={t.common.language}
      className="flex items-center gap-1 rounded-md border border-border p-1"
    >
      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-label="English"
        aria-pressed={language === "en"}
        className={cn(
          "rounded px-2 py-1 text-xs font-medium transition-colors",
          language === "en" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
        )}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage("fr")}
        aria-label="Français"
        aria-pressed={language === "fr"}
        className={cn(
          "rounded px-2 py-1 text-xs font-medium transition-colors",
          language === "fr" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
        )}
      >
        FR
      </button>
    </div>
  )
}
