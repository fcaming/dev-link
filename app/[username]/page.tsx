import { db } from "@/lib/db/db";
import { notFound } from "next/navigation";
import { Link2 } from "lucide-react"
import Link from "next/link";

interface ProfilePageProps {
    params: Promise<{ username: string }>;
}

// Función auxiliar con SVGs personalizados para marcas comerciales
function getLinkIcon(title: string) {
    const lower = title.toLowerCase();

    if (lower.includes("github")) {
        return (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
        );
    }

    if (lower.includes("linkedin")) {
        return (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
            </svg>
        );
    }

    // Logo de Twitter / X
    if (lower.includes("twitter") || lower.includes(" x ")) {
        return (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
        );
    }
    // Logo de YouTube
    if (lower.includes("youtube")) {
        return (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z" />
                <polygon points="10 15 15 12 10 9" />
            </svg>
        );
    }
    // Logo de Instagram
    if (lower.includes("instagram")) {
        return (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
        );
    }
    // Icono por defecto si no es ninguna de las anteriores
    return <Link2 className="h-5 w-5" />;
}

export default async function ProfilePage({ params }: ProfilePageProps) {

    const { username } = await params;

    // Buscamos el usuario que tenga enlaces activos
    const user = await db.user.findUnique({
        where: { username: username.toLowerCase() },
        include: {
            links: {
                where: { isActive: true },
                orderBy: { order: "asc" },
            },
        },
    });

    // 2. Si el usuario no existe en la base de datos, lanzamos un 404 nativo
    if (!user) {
        notFound();
    }

    const initials = (user.name || user.username).split(" ").map((n) => n[0]).join("").toLocaleUpperCase();

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 px-4 py-16 font-sans text-zinc-100 relative overflow-hidden">
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -z-10 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl" />
            <div className="absolute bottom-1/3 left-1/2 -translate-x-1/2 -z-10 h-96 w-96 rounded-full bg-purple-500/10 blur-3xl" />


            <div className="w-full max-w-xl text-center">
                {/* Avatar */}
                <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-linear-to-r from-indigo-500 to-purple-500 text-3xl font-bold tracking-wider text-white shadow-xl shadow-indigo-500/10 border border-zinc-800">
                    {initials}
                </div>

                {/* Nombre e info del Dev */}
                <h1 className="text-3xl font-extrabold tracking-tight text-zinc-100">
                    {user.name || `@${user.username}`}
                </h1>
                <p className="mt-2 text-sm text-zinc-400 font-medium">
                    @{user.username}
                </p>

                {/* Listado de enlaces */}

                <div className="mt-10 space-y-4">
                    {user.links.length === 0 ? (
                        <p className="text-zinc-500 text-sm"> Este perfil no tiene enlaces activos por el momento.</p>
                    ) : (
                        user.links.map((link) => (
                            <a href={`/api/click?id=${link.id}`}
                                key={link.id}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center justify-between rounded-2xl border border-zinc-800 bg-zinc-900/40 p-4.5 backdrop-blur-md transition-all duration-300 hover:scale-[1.02] hover:border-zinc-700/80 hover:bg-zinc-900/60 hover:shadow-lg hover:shadow-indifo-500/5 cursor-pointer"
                            >
                                <div className="flex items-center gap-4">
                                    {/* Iconos del enlace */}
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl- bg-zinc-800/80 text-zinc-400 group-hover:bg-indigo-500/10 group-hover:text-indigo-400 transition-colors border border-zinc-700/30">
                                        {getLinkIcon(link.title)}
                                    </div>

                                    <span className="font-semibold text-zinc-200 group-hover:text-white transition-colors:">
                                        {link.title}
                                    </span>
                                </div>

                                {/* Flechita esteticas */}

                                <div className="text-zinc-600 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all">
                                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                    </svg>
                                </div>
                            </a>
                        ))
                    )}
                </div>

                {/* Footer */}

                <footer className="mt-20">
                    <Link
                        href="/"
                        className="text-xs font-semibold uppercase tracking-widest text-zinc-500 hover:text-indigo-400 transition-colors"
                    >
                        Creado con DevLink
                    </Link>
                </footer>
            </div>
        </div>
    );
}