import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { verifyToken } from "./lib/auth/auth";


export async function middleware(request: NextRequest) {
    // Buscamos la cookie que guardará la sesión del usuario
    const tokenCookie = request.cookies.get("token")?.value
}