import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import Database from "better-sqlite3";

// Declaración global para evitar múltiples instancias de Prisma en desarrollo
const globalForPrisma = global as unknown as {
    prisma: PrismaClient | undefined
};

const dbFile = "prisma/dev.db";

export const db = globalForPrisma.prisma || (() => {
    // 1. Inicializamos el driver nativo de SQLite
    const sqlite = new Database(dbFile);
    // 2. Creamos el adaptador que traduce las queries de Prisma al driver
    const adapter = new PrismaBetterSqlite3(sqlite);
    // 3. Pasamos el adaptador al cliente de Prisma
    return new PrismaClient({ adapter });
})();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db;