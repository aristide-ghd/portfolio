"use client"

import { useLanguage } from "@/lib/language-context"
import { cn } from "@/lib/utils"

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()

  return (
    <div className="flex items-center gap-1 rounded-md border border-border p-1">
      <button
        onClick={() => setLanguage("en")}
        className={cn(
          "px-2 py-1 text-xs font-medium rounded transition-colors",
          language === "en" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
        )}
      >
        EN
      </button>
      <button
        onClick={() => setLanguage("fr")}
        className={cn(
          "px-2 py-1 text-xs font-medium rounded transition-colors",
          language === "fr" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
        )}
      >
        FR
      </button>
    </div>
  )
}
