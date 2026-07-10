import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyToken } from "@/lib/auth/auth";
import { db } from "@/lib/db/db";
import AddLinkForm from "./AddLinkForm";
import LinkItem from "./LinkItem";
import LogoutButton from "./LogoutButton";
import { BarChart3, Globe, Eye, Award, ExternalLink } from "lucide-react";

export default async function DashboardPage() {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) redirect("/login");

    const payload = await verifyToken(token);
    if (!payload) redirect("/login");

    const user = await db.user.findUnique({
        where: { id: payload.userId },
        include: {
            links: {
                orderBy: { order: "asc" },
            },
        },
    });

    if (!user) redirect("/login");

    const totalClicks = user.links.reduce((acc, link) => acc + link.clicksCount, 0);
    const activeLinksCount = user.links.filter((l) => l.isActive).length;
    const popularLink = user.links.length > 0 ? [...user.links].sort((a, b) => b.clicksCount - a.clicksCount)[0] : null;

    const referrerStats = await db.clickLog.groupBy({
        by: ["referrer"],
        where: {
            link: {
                userId: user.id,
            },
        },
        _count: {
            id: true,
        },
        orderBy: {
            _count: {
                id: "desc",
            },
        },
    });

    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
    sevenDaysAgo.setHours(0, 0, 0, 0);

    const clicksLast7DaysLogs = await db.clickLog.findMany({
        where: {
            link: {
                userId: user.id,
            },
            createdAt: {
                gte: sevenDaysAgo,
            },
        },
        select: {
            createdAt: true,
        }
    });

    const last7DaysData = Array.from({ length: 7 }).map((_, i) => {
        const date = new Date();
        date.setDate(date.getDate() - i);

        const formattedDate = date.toLocaleDateString("es-ES", { weekday: "short", day: "numeric" });
        const dateString = date.toISOString().split("T")[0];

        const count = clicksLast7DaysLogs.filter((log) => {
            const logDateString = log.createdAt.toISOString().split("T")[0];
            return logDateString === dateString;
        }).length;

        return {
            label: formattedDate,
            count,
        };
    }).reverse();
    const maxClicksInGraph = Math.max(...last7DaysData.map((d) => d.count), 1);

    return (
        <div className="min-h-screen bg-zinc-950 font-sans text-zinc-100">
            {/* Header */}
            <header className="border-b border-zinc-900 bg-zinc-900/20 backdrop-blur-md sticky top-0 z-50">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                    <div className="flex items-center gap-3">
                        <span className="text-xl font-bold bg-linear-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                            DevLink
                        </span>
                        <span className="rounded-full bg-zinc-800/80 px-3 py-1 text-xs text-zinc-400 border border-zinc-800">
                            Admin Panel
                        </span>
                    </div>

                    <div className="flex items-center gap-4">
                        <a
                            target="_blank"
                            rel="noopener noreferrer"
                            href={`/${user.username}`} className="flex items-center gap-1.5 text-sm text-indigo-400 hover:text-indigo-300 transition-colors">
                            Ver perfil público
                            <ExternalLink className="h-4 w-4" />
                        </a>
                        <LogoutButton />
                    </div>
                </div>
            </header>

            <main className="mx-auto max-w-7xl px-6 py-10">
                {/* Nombre del desarrollador */}
                <div className="mb-10">
                    <h1 className="text-3xl font-bold text-zinc-100">Hola, {user.name || user.username} 🤙</h1>
                    <p className="text-sm text-zinc-400 mt-1">Aquí tienes el rendimiento de tus enlaces profesionales.</p>
                </div>

                {/* Fila de tarjetas métricas */}
                <div className="mb-10 grid gap-5 sm:grid-cols-3">
                    {/* Tarjetas visitas totales */}
                    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6 backdrop-blur-md flex items-center justify-between">
                        <div>
                            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Visitas Totales</span>
                            <p className="text-3xl font-bold mt-1 text-zinc-100">{totalClicks}</p>
                        </div>

                        <div className="rounded-xl bg-indigo-500/10 p-3 text-indigo-400 border border-indigo-500/10">
                            <Eye className="h-6 w-6" />
                        </div>
                    </div>

                    {/* Tarjeta Enlaces Activos */}
                    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6 backdrop-blur-md flex items-center justify-between">
                        <div>
                            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Enlaces Activos</span>
                            <p className="text-3xl font-bold mt-1 text-zinc-100">{activeLinksCount}
                                <span className="text-sm text-zinc-500"> / {user.links.length}</span>
                            </p>
                        </div>
                        <div className="rounded-xl bg-green-500/10 p-3 backdrop-blur-md flex items-center justify-between">
                            <Globe className="h-6 w-6" />
                        </div>
                    </div>

                    {/* Tarjeta Enlace Estrella */}
                    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6 backdrop-blur-md flex items-center justify-between">
                        <div>
                            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Enlace Estrella</span>
                            <p className="text-lg font-bold mt-1 text-zinc-100 truncate max-w-50">
                                {popularLink ? popularLink.title : "Ninguno"}
                            </p>

                            <span className="text-xs text-zinc-400"> {popularLink ? popularLink.clicksCount : 0}</span>
                        </div>
                        <div className="rounded-xl bg-purple-500/10 p-3 text-purple-400 border border-purple-500/10">
                            <Award className="h-6 w-6" />
                        </div>
                    </div>
                </div>


                {/* Panel de dos columnas */}
                <div className="grid gap-8 lg:grid-cols-12">
                    {/* Columna izquierda: CRUD de Enlaces (7 cols) */}
                    <div className="lg:col-span-7 space-y-6">
                        <AddLinkForm />

                        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/20 p-6 backdrop-blur-md">
                            <h2 className="text-lg font-semibold text-zinc-100 mb-4">Tus Enlaces</h2>

                            {user.links.length === 0 ? (<div className="text-center py-10 text-zinc-500 text-sm">
                                Aún no has agregado ningún enlace. ¡Agrega el primero arriba!
                            </div>

                            ) : (
                                <div className="space-y-4">
                                    {user.links.map((link) => (
                                        <LinkItem
                                            key={link.id}
                                            id={link.id}
                                            title={link.title}
                                            url={link.url}
                                            clicksCount={link.clicksCount}
                                            isActive={link.isActive}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Columna derecha: Analiticas Gráficas */}
                    <div className="lg:col-span-5 space-y-6">
                        {/* Gráfico de Clicks de 7 días */}
                        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/20 p-6 backdrop-blur-md">
                            <h2 className="text-lg font-semibold text-zinc-100 mb-2 flex items-center gap-2">
                                <BarChart3 className="h-5 w-5 text-indigo-400" /> Tráfico Semanal
                            </h2>
                            <p className="text-xs text-zinc-500 mb-6">Clicks registrados en los últimos 7 días</p>

                            {/* El Gráfico a Medida */}
                            <div className="flex h-48 items-end justify-between gap-3 pt-6 border-b border-zinc-800">
                                {last7DaysData.map((day, idx) => {
                                    const percentage = (day.count / maxClicksInGraph) * 100;

                                    return (
                                        <div key={idx} className="flex flex-col items-center flex-1 group h-full justify-end">
                                            {/* Tooltip que se muestra al hacer hover sobre la barra */}

                                            <span className="pointer-events-none mb-1 opacity-0 group-hover:opacity-100 transition-opacity bg-indigo-500 text-[10px] text-white font-bold px-1.5 py-0.5 rounded shadow-lg -translate-y-0.5"
                                            >{day.count}
                                            </span>

                                            {/* Barra Dinámica */}
                                            <div
                                                style={{ height: `${percentage}%` }}
                                                className="w-full rounded-t-md bg-linear-to-t from-indigo-600/80 to-indigo-400 transition-all duration-300 group-hover:from-indigo-500 group-hover:to-purple-400 cursor-pointer min-h-1"
                                            />

                                            {/* Label del Día */}
                                            <span className="mt-2 text-[10px] text-zinc-500 font-medium text-center truncate">{day.label}</span>

                                        </div>
                                    );
                                })}

                            </div>
                        </div>

                        {/* Fuente de Tráfico (Referrers) */}
                        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/20 p-6 backdrop-blur-md">
                            <h2 className="text-lg font-semibold text-zinc-100 mb-4 flex items-center gap-2">
                                <Globe className="h-5 w-5 text-purple-400" />
                                Fuentes de Tráfico
                            </h2>

                            {referrerStats.length === 0 ? (
                                <div className="text-center py-6 text-zinc-500 text-sm">
                                    No hay datos de tráfico aún.
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {referrerStats.map((stat, idx) => {
                                        const count = stat._count.id;
                                        const percent = Math.round((count / totalClicks) * 100) || 0;

                                        return (
                                            <div key={idx} className="space-y-1.5">
                                                <div className="flex justify-between text-xs">
                                                    <span className="font-medium text-zinc-300" >{stat.referrer}</span>
                                                    <span className="text-zinc-500">{count} Clicks ({percent}%)</span>
                                                </div>
                                                {/* Barra de progreso */}
                                                <div className="h-2 w-full rounded-full bg-zinc-950 overflow-hidden">
                                                    <div style={{ width: `${percent}%` }}
                                                        className="h-full rounded-full bg-linear-to-r from-indigo-500 to-purple-500"
                                                    />
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}

                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}