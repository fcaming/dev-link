import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";

// Declaramos nuestra JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || "llave_secreta_por_defecto_para_desarrollo_12345";
// Convertimos el Secret a Uint8Array requerido para jose
const key = new TextEncoder().encode(JWT_SECRET);

export type Payload = {
    userId: string;
    username: string;
}

/**
 * Hashear la contraseña
 * @param password 
 * @returns 
 */
export async function hashPassword(password: string): Promise<string> {
    const salt = await bcrypt.genSalt(10);
    return bcrypt.hash(password, salt);
}

/**
 * Comparar la contraseña con el hash
 * @param password 
 * @param hash 
 * @returns 
 */
export async function comparePassword(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
}

/**
 * Generar un JWT Token para la sesión del usuario
 * @param payload 
 * @returns 
 */
export async function signJWT(payload: { userId: string, username: string }) {
    return new SignJWT(payload)
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime("7d")
        .sign(key);
}

/**
 * Verificamos si el token es valido
 * @param token
 * @returns 
 */
export async function verifyToken(token: string): Promise<Payload> {
    try {
        const { payload } = await jwtVerify(token, key, {
            algorithms: ["HS256"],
        });
        return payload as { userId: string; username: string };
    } catch (error) {
        throw Error("Token invalido " + error)
    }
}