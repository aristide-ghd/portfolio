import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: "Aristide GBOHAIDA | Portfolio",
        short_name: "AG Portfolio",
        description: "Professional portfolio of Aristide GBOHAIDA - Full Stack Developer",
        start_url: "/",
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
