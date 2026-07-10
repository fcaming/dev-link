import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { verifyToken } from "./lib/auth/auth";


export async function middleware(request: NextRequest) {
    // Buscamos la cookie que guardará la sesión del usuario
    const tokenCookie = request.cookies.get("token")?.value;

    // Si no existe cookie se redirige al login
    if (!tokenCookie) {
        const loginUrl = new URL("/login", request.url);
        return NextResponse.redirect(loginUrl);
    }

    try {
        // Si existe cookie, intentamos verificarlo
        const payload = await verifyToken(tokenCookie);

        // Si la verificación devuelve null, redirigimos al login
        if (!payload) {
            const response = NextResponse.redirect(new URL("/login", request.url));
            response.cookies.delete("token"); // Eliminamos la cookie invalida
            return response;
        }
        // Si todo es correcto dejamos pasar la petición
        return NextResponse.next();
    } catch (error) {
        // Si verifyToken arroja un error (token manipulado o vencido)
        console.error(error);
        const response = NextResponse.redirect(new URL("/login", request.url));
        response.cookies.delete("token");
        return response;
    }
}

// Configuración: El middleware solo se ejecutará para rutas que empiecen con /admin/
export const config = {
    matcher: ["/admin/:path*"],
}