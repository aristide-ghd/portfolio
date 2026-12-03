import { NextResponse } from "next/server"
import dbConnect from "@/lib/db"
import Message from "@/models/Message"
import { Resend } from "resend"
import { z } from "zod"

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null
const storageEnabled = Boolean(process.env.MONGODB_URI)

function escapeHtml(value: string) {
    return value.replace(
        /[&<>"']/g,
        (char) =>
            ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;",
            })[char]!
    )
}

// Basic Rate Limiting
const rateLimitMap = new Map<string, { count: number; lastReset: number }>()
const LIMIT = 5
const WINDOW = 60 * 60 * 1000 // 1 heure

// Validation Schema
const contactSchema = z.object({
    name: z.string().trim().min(2, "Le nom est trop court").max(100, "Le nom est trop long"),
    email: z
        .string()
        .trim()
        .email("Format d'email invalide")
        .max(254, "L'email est trop long"),
    subject: z.string().trim().min(2, "Le sujet est trop court").max(200, "Le sujet est trop long"),
    message: z
        .string()
        .trim()
        .min(10, "Le message est trop court")
        .max(5000, "Le message est trop long"),
    website: z.string().trim().max(200).optional(), // Honeypot
})

const MAX_BODY_BYTES = 20_000

export async function POST(req: Request) {
    try {
        const contentType = req.headers.get("content-type")?.toLowerCase() ?? ""
        if (!contentType.includes("application/json")) {
            return NextResponse.json(
                { error: "Type de contenu non pris en charge." },
                { status: 415 }
            )
        }

        const contentLength = Number(req.headers.get("content-length") ?? 0)
        if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
            return NextResponse.json({ error: "Requête trop volumineuse." }, { status: 413 })
        }

        const forwardedFor = req.headers.get("x-forwarded-for")
        const ip = (
            forwardedFor?.split(",")[0]?.trim() ||
            req.headers.get("x-real-ip") ||
            "anonymous"
        ).slice(0, 64)
        const now = Date.now()

        if (rateLimitMap.size > 5000) {
            for (const [key, value] of rateLimitMap) {
                if (now - value.lastReset > WINDOW) rateLimitMap.delete(key)
            }
        }

        // Rate Limiting Logic
        const rateData = rateLimitMap.get(ip)
        if (rateData) {
            if (now - rateData.lastReset > WINDOW) {
                rateLimitMap.set(ip, { count: 1, lastReset: now })
            } else if (rateData.count >= LIMIT) {
                return NextResponse.json(
                    { error: "Trop de messages envoyés. Veuillez réessayer plus tard." },
                    { status: 429 }
                )
            } else {
                rateData.count++
            }
        } else {
            rateLimitMap.set(ip, { count: 1, lastReset: now })
        }

        const rawBody = await req.text()
        if (rawBody.length > MAX_BODY_BYTES) {
            return NextResponse.json({ error: "Requête trop volumineuse." }, { status: 413 })
        }

        let body: unknown
        try {
            body = JSON.parse(rawBody)
        } catch {
            return NextResponse.json(
                { error: "Corps de requête invalide." },
                { status: 400 }
            )
        }

        // Validation Zod
        const validation = contactSchema.safeParse(body)
        if (!validation.success) {
            return NextResponse.json(
                { error: validation.error.issues[0].message },
                { status: 400 }
            )
        }

        const { name, email, subject, message, website } = validation.data

        // Honeypot check: If bot filled the hidden field, return fake success
        if (website) {
            return NextResponse.json({ message: "Message envoyé avec succès" }, { status: 201 })
        }

        const safeName = escapeHtml(name)
        const safeEmail = escapeHtml(email)
        const safeSubject = escapeHtml(subject)
        const safeMessage = escapeHtml(message)

        if (!storageEnabled && !resend) {
            return NextResponse.json(
                { error: "Le service de contact est temporairement indisponible." },
                { status: 503 }
            )
        }

        if (storageEnabled) {
            await dbConnect()
            const newMessage = new Message({
                name,
                email,
                subject,
                message,
            })

            await newMessage.save()
        }

        // Send email via Resend
        let emailSent = false
        if (resend) {
            try {
                await resend.emails.send({
                    from: "Portfolio <onboarding@resend.dev>",
                    to: "aristidegbohaida@gmail.com",
                    subject: `Nouveau message: ${subject.replace(/[\r\n]+/g, " ")}`,
                    html: `
                        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; background-color: #ffffff;">
                            <div style="background-color: #0f172a; padding: 24px; text-align: center;">
                                <h1 style="color: #ffffff; margin: 0; font-size: 24px;">Nouveau Message Portfolio</h1>
                            </div>
                            <div style="padding: 24px;">
                                <p style="margin-top: 0; color: #475569;">Vous avez reçu une nouvelle demande de contact via votre site web.</p>
                                <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 24px 0;">
                                <div style="margin-bottom: 16px;">
                                    <p style="margin: 0; font-weight: bold; color: #1e293b;">Expéditeur</p>
                                    <p style="margin: 4px 0; color: #475569;">${safeName} (${safeEmail})</p>
                                </div>
                                <div style="margin-bottom: 16px;">
                                    <p style="margin: 0; font-weight: bold; color: #1e293b;">Sujet</p>
                                    <p style="margin: 4px 0; color: #475569;">${safeSubject}</p>
                                </div>
                                <div style="margin-bottom: 24px;">
                                    <p style="margin: 0; font-weight: bold; color: #1e293b;">Message</p>
                                    <div style="margin: 8px 0; padding: 16px; background-color: #f8fafc; border-radius: 6px; color: #334155; line-height: 1.5; white-space: pre-wrap;">${safeMessage}</div>
                                </div>
                                <a href="mailto:${safeEmail}" style="display: inline-block; background-color: #3b82f6; color: #ffffff; padding: 12px 24px; border-radius: 6px; text-decoration: none; font-weight: bold;">Répondre par email</a>
                            </div>
                            <div style="background-color: #f1f5f9; padding: 16px; text-align: center; font-size: 12px; color: #64748b;">
                                Envoyé depuis votre portfolio personnel.
                            </div>
                        </div>
                    `,
                })
                emailSent = true
            } catch (emailError) {
                console.error("Failed to send email:", emailError)
            }
        }

        if (!storageEnabled && !emailSent) {
            return NextResponse.json(
                { error: "L'envoi du message a échoué. Veuillez réessayer." },
                { status: 502 }
            )
        }

        return NextResponse.json({ message: "Message envoyé avec succès" }, { status: 201 })
    } catch (error: any) {
        console.error("Contact API error:", error)
        return NextResponse.json({ error: "Erreur interne du serveur" }, { status: 500 })
    }
}
