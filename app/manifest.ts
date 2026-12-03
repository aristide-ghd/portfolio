import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: "Aristide GBOHAÏDA | Portfolio",
        short_name: "AG Portfolio",
        description: "Portfolio of Aristide GBOHAÏDA - Node.js Backend Developer",
        lang: "en",
        start_url: "/",
        scope: "/",
        display: "standalone",
        background_color: "#0f172a",
        theme_color: "#0f172a",
        icons: [
            {
                src: "/icon-512.png",
                sizes: "512x512",
                type: "image/png",
            },
        ],
    }
}
