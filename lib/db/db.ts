import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import path from "path";

// Declaración global para evitar múltiples instancias de Prisma en desarrollo
const globalForPrisma = global as unknown as {
    prisma: PrismaClient | undefined
};

const dbFile = path.join(process.cwd(), "dev.db");

export const db = globalForPrisma.prisma || (() => {
    // Creamos el adaptador que traduce las queries de Prisma al driver
    const adapter = new PrismaBetterSqlite3({ url: dbFile });
    // Pasamos el adaptador al cliente de Prisma
    return new PrismaClient({ adapter });
})();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db;