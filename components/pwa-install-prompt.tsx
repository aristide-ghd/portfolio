"use client"

import { useState, useEffect } from "react"
import { Share, X, Download, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/language-context"
import { cn } from "@/lib/utils"

export function PWAInstallPrompt() {
    const { t } = useLanguage()
    const [showPrompt, setShowPrompt] = useState(false)
    const [platform, setPlatform] = useState<"android" | "ios" | "other">("other")
    const [deferredPrompt, setDeferredPrompt] = useState<any>(null)

    useEffect(() => {
        // 1. Check if already installed (standalone mode)
        const isStandalone = window.matchMedia("(display-mode: standalone)").matches ||
            (window.navigator as any).standalone ||
            document.referrer.includes("android-app://")

        if (isStandalone) return

        // 2. Check if user already dismissed the prompt
        const isDismissed = localStorage.getItem("pwa-prompt-dismissed")
        if (isDismissed) return

        // 3. Detect platform
        const userAgent = window.navigator.userAgent.toLowerCase()
        if (/iphone|ipad|ipod/.test(userAgent)) {
            setPlatform("ios")
        } else if (/android/.test(userAgent)) {
            setPlatform("android")
        }

        // 4. Listen for Chrome/Android install prompt
        const handleBeforeInstallPrompt = (e: any) => {
            e.preventDefault()
            setDeferredPrompt(e)
            // Show prompt after a delay for Android
            setTimeout(() => setShowPrompt(true), 20000)
        }

        window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt)

        // For iOS, show after a delay as there is no event
        if (/iphone|ipad|ipod/.test(userAgent)) {
            setTimeout(() => setShowPrompt(true), 20000)
        }

        return () => {
            window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt)
        }
    }, [])

    const handleInstallClick = async () => {
        if (!deferredPrompt) return

        deferredPrompt.prompt()
        const { outcome } = await deferredPrompt.userChoice

        if (outcome === "accepted") {
            setShowPrompt(false)
        }
        setDeferredPrompt(null)
    }

    const handleDismiss = () => {
        setShowPrompt(false)
        localStorage.setItem("pwa-prompt-dismissed", "true")
    }

    if (!showPrompt) return null

    return (
        <div className="fixed bottom-6 left-4 right-4 z-[100] sm:left-auto sm:right-6 sm:w-80 animate-in fade-in slide-in-from-bottom-5 duration-500">
            <div className="bg-card border border-border rounded-xl shadow-2xl overflow-hidden">
                <div className="p-4 relative">
                    <button
                        onClick={handleDismiss}
                        className="absolute top-2 right-2 p-1 text-muted-foreground hover:text-foreground transition-colors"
                    >
                        <X className="h-4 w-4" />
                    </button>

                    <div className="flex items-start gap-4 mb-4">
                        <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                            <img src="/icon-512.png" alt="AG" className="h-8 w-8 rounded-md" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-foreground text-sm leading-tight mb-1">
                                {t.pwa.installTitle}
                            </h3>
                            <p className="text-xs text-muted-foreground leading-snug">
                                {t.pwa.installDesc}
                            </p>
                        </div>
                    </div>

                    {platform === "android" ? (
                        <Button
                            onClick={handleInstallClick}
                            className="w-full gap-2 text-xs font-bold uppercase tracking-wider"
                            size="sm"
                        >
                            <Download className="h-3.5 w-3.5" />
                            {t.pwa.installBtn}
                        </Button>
                    ) : platform === "ios" ? (
                        <div className="bg-muted/50 rounded-lg p-3 flex items-center gap-3 text-xs border border-border/50">
                            <div className="flex flex-col items-center gap-1 shrink-0">
                                <div className="p-1.5 bg-background rounded-md shadow-sm border border-border">
                                    <Share className="h-4 w-4 text-blue-500" />
                                </div>
                            </div>
                            <p className="text-muted-foreground italic">
                                {t.pwa.iosInstructions}
                            </p>
                        </div>
                    ) : (
                        <div className="flex items-center gap-2 text-xs text-muted-foreground bg-muted/30 p-2 rounded-lg italic">
                            <Info className="h-4 w-4 shrink-0 text-primary" />
                            <span>Utilisez le menu de votre navigateur pour installer cette application.</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
