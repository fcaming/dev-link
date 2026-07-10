//  Crear el Route Handler (API Endpoint) para la captura y analítica de clics 
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db/db";

export async function GET(request: NextRequest) {
    // Extraemos los query parameters del URL (ej: ?id=xxxxxx)
    const { searchParams } = new URL(request.url);
    const linkId = searchParams.get("id");
    // Si no se provee un ID, redirigimos al inicio de forma segura
    if (!linkId) {
        return NextResponse.redirect(new URL("/", request.url));
    }

    try {
        // Buscamos el enlace correspondiente en la base de datos
        const link = await db.link.findUnique({
            where: { id: linkId },
        });

        // Si el enlace no existe o está desactivado, redirigimos al inicio
        if (!link || !link.isActive) {
            return NextResponse.redirect(new URL("/", request.url));
        }

        // Extraemos metadatos de los Headers HTTP para las analíticas
        const referrerHeader = request.headers.get("referer");
        const userAgent = request.headers.get("user-agent") || "Desconocido";

        // Clasificamos el referrer para hacerlo más legible en gráficos
        let referrer = "Directo";
        if (referrerHeader) {
            const refUrl = new URL(referrerHeader);
            if (refUrl.hostname.includes("linkedin")) referrer = "LinkedIn";
            else if (refUrl.hostname.includes("github")) referrer = "GitHub";
            else if (refUrl.hostname.includes("twitter") || refUrl.hostname.includes("x.com")) referrer = "Twitter / X";

            else referrer = refUrl.hostname; // Si viene de otra web, guardamos su dominio
        }

        // Esto asegura que ambas operaciones ocurran con éxito. Si una falla, ninguna se guarda.
        await db.$transaction([
            db.clickLog.create({
                data: {
                    linkId: link.id,
                    referrer,
                    userAgent
                }
            }),
            // Incrementamos el contador rápido en la tabla Link (así nos ahorramos hacer COUNTs pesados)
            db.link.update({
                where: { id: link.id },
                data: {
                    clicksCount: {
                        increment: 1,
                    }
                }
            })
        ]);

        // Formatear la URL de destino final de manera robusta
        let targetUrl = link.url.trim();
        // Si el usuario guardó "github.com" en lugar de "https://github.com", lo corregimos al vuelo
        if (!targetUrl.startsWith("http://") && !targetUrl.startsWith("https://") && !targetUrl.startsWith("/")) {
            targetUrl = `https://${targetUrl}`;
        }

        // Redirección final
        return NextResponse.redirect(new URL(targetUrl, request.url));

    } catch (error) {
        console.error("Error al registrar analítica de clic: ", error);
    }
}