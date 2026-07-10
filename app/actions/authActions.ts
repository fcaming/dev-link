"use server" // Indica a NextJS que todas las funciones en este archivos se ejecutan en el servidor

import { db } from "@/lib/db/db";
import { hashPassword, comparePassword, signJWT } from "@/lib/auth/auth";
import { cookies } from "next/headers";

/**
 * Acción de Registro
 * @param prevState 
 * @param formData 
 * @returns 
 */
export async function registerUser(prevState: unknown, formData: FormData) {
    const username = formData.get("username") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const name = formData.get("name") as string;

    if (!username || !email || !password) {
        return {
            success: false,
            error: "Todos los campos obligatorios deben completarse"
        };
    }

    const cleanUsername = username.trim().toLowerCase().replace(/[^a-z0-9-_]/g, "")

    if (cleanUsername.length < 3) {
        return {
            success: false,
            error: "El nombre de usuario debe tener al menos 3 caracteres"
        };
    }

    try {
        const existingEmail = await db.user.findUnique({
            where: { email },
        })

        if (existingEmail) {
            return {
                success: false,
                error: "El correo electrónico ya está registrado"
            };
        }

        /* const existingUser = await db.user.findUnique({
            where: { username: cleanUsername },
        })

        if (existingUser) {
            return {
                success: false,
                error: "El nombre de usuario ya esta en uso"
            };
        } */

        const hashedPassword = await hashPassword(password)

        await db.user.create({
            data: {
                username: cleanUsername,
                email,
                password: hashedPassword,
                name: name || '',
            },
        })

        return { success: true, error: null }

    } catch (error) {
        console.error("Error en registro: ", error)
        return {
            success: false,
            error: `Ocurrió un error inesperado al registrar usuario: ${error}`
        };
    }
}

/**
 * Acción de Inicio de Sesión
 * @param prevState 
 * @param formData 
 */
export async function loginUser(prevState: unknown, formData: FormData) {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    if (!email || !password) {
        return {
            success: false,
            error: "Complete todos los campos"
        };
    }

    try {
        const user = await db.user.findUnique({
            where: { email },
        })

        if (!user) {
            return {
                success: false,
                error: "Correo incorrecto"
            };
        }

        const isPasswordValid = await comparePassword(password, user.password);

        if (!isPasswordValid) {
            return {
                success: false,
                error: "Contraseña incorrecta"
            };
        }

        const token = await signJWT({
            userId: user.id,
            username: user.username
        })

        const cookieStore = await cookies();

        cookieStore.set("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: "strict",
            maxAge: 60 * 24 * 7,
            path: "/"
        });

        return { success: true, error: null }
    } catch (error) {
        console.error(error);
        return { success: false, error: "Ocurrió un error inesperado al iniciar sesión" };
    }
}

/**
 * Acción de Cerrar Sesión
 * @returns 
 */
export async function logoutUser() {
    try {
        const cookieStore = await cookies();
        cookieStore.delete("token");
        return { success: true };
    } catch (error) {
        console.error("Error en logut", error);
        return { success: false }
    }
}