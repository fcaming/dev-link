"use server"

import { db } from "@/lib/db/db";
import { cookies } from "next/headers";
import { Payload, verifyToken } from "@/lib/auth/auth";
import { revalidatePath } from "next/cache";

/**
 * Función Auxiliar interna para validar la sesión del usuario en cada acción
 * @returns 
 */
async function getAuthenticatedUser(): Promise<Payload | null> {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get("token")?.value;

        if (!token) return null;

        const payload = await verifyToken(token);
        return payload;

    } catch (error) {
        console.error(error)
        return null;
    }
}

/**
 * Acción de obtener todos los Enlaces del usuario
 * @returns 
 */
export async function getLinks() {
    const user = await getAuthenticatedUser();

    if (!user) throw new Error("No autorizado!");

    try {
        return await db.link.findMany({
            where: { userId: user.userId },
            orderBy: { order: "asc" }, // Los listamos en orden personalizado
        })
    } catch (error) {
        console.error("Error al obtener enlaces: ", error);
        return [];
    }
}

/**
 * Acción para crear un nuevo Enlace
 * @param title 
 * @param url 
 * @param icon 
 */
export async function createLink(title: string, url: string, icon?: string) {
    const user = await getAuthenticatedUser();

    if (!user) return { success: false, error: "No autorizado" };

    if (!title || !url) {
        return { success: false, error: "El titulo y la URL son requeridos" };
    }

    try {
        const count = await db.link.count({
            where: { userId: user.userId },
        });

        await db.link.create({
            data: {
                title,
                url,
                icon: icon || null,
                order: count,
                userId: user.userId
            },
        });

        // revalidamos la cache del dashboard y del perfil
        revalidatePath("/admin/dashboard");
        revalidatePath(`/${user.username}`);

        return { success: true };

    } catch (error) {
        console.error(error);
        return { success: false, error: "No se pudo crear el enlace" }
    }
}

/**
 * Accion de actualizar un Enlace
 * @param linkId 
 * @param data 
 * @returns 
 */
export async function updateLink(linkId: string, data: {
    title?: string; url?: string; icon?: string; isActive?: boolean; order?: number
}) {

    const user = await getAuthenticatedUser();
    if (!user) return { success: false, error: "No autorizado" };

    try {
        const link = await db.link.findUnique({
            where: { id: linkId }
        });

        if (!link || link.userId !== user.userId) {
            return { success: false, error: "Enlace no encontrado o no autorizado" }
        }

        // Actualizamos el enlace
        await db.link.update({
            where: { id: linkId },
            data: {
                title: data.title,
                url: data.url,
                icon: data.icon,
                isActive: data.isActive,
                order: data.order
            },
        })

        // Revalidamos la caché para actualizar el frontend
        revalidatePath("/admin/dashboard");
        revalidatePath(`/${user.username}`);

        return { success: true };
    } catch (error) {
        console.error("Error al actualizar enlace:", error);
        return { success: false, error: "No se pudo actualizar el enlace" };
    }
}
/**
 * Acción para eliminar un enlace
 * @param linkId 
 * @returns 
 */
export async function deleteLink(linkId: string) {
    const user = await getAuthenticatedUser();
    if (!user) return { success: false, error: "No autorizado" };

    try {
        const link = await db.link.findUnique({
            where: { id: linkId },
        });
        if (!link || link.userId !== user.userId) {
            return { success: false, error: "Enlace no encontrado o no autorizado" };
        }

        await db.link.delete({
            where: { id: linkId },
        });
        // Revalidamos caché
        revalidatePath("/admin/dashboard");
        revalidatePath(`/${user.username}`);

        return { success: true };

    } catch (error) {
        console.error("Error al eliminar enlace:", error);
        return { success: false, error: "No se pudo eliminar el enlace" };
    }
}