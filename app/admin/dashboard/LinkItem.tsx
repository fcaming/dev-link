"use client"

import { useTransition } from "react"
import { updateLink, deleteLink } from "@/app/actions/linkActions"
import { Trash2, ExternalLink, BarChart3 } from "lucide-react"

interface LinkItemProps {
    id: string;
    title: string;
    url: string;
    clicksCount: number;
    isActive: boolean;
}


export default function LinkItem({ id, title, url, clicksCount, isActive }: LinkItemProps) {

    const [isPending, startTransition] = useTransition();

    // Cambiar el estado de activo a inactivo
    const handleToggleActive = () => {
        startTransition(async () => {
            await updateLink(id, { isActive: !isActive });
        })
    }

    // Eliminar enlace
    const handleDelete = () => {
        if (confirm(`¿Estás seguro de que desea eliminar ${title}?`)) {
            startTransition(async () => {
                await deleteLink(id);
            })
        }
    }

    return (
        <div className="flex flex-col justify-between gap-4 rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 transition-all hover:border-zinc-700/60 sm:flex-row sm:items-center">
            <div className="space-y-1">
                <h3 className="font-semibold text-zinc-100 flex items-center gap-2">
                    {title}
                    <a href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-zinc-500 hover:text-indigo-400 transition-colors"
                    >
                        <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                </h3>
                <p className="text-xs text-zinc-500 truncate max-w-xs sm:max-w-md">{url}</p>
            </div>

            <div className="flex items-center justify-between gap-6 sm:justify-end">
                {/* Contador de clicks */}
                <div className="flex items-center gap-1 5 text-zinc-400 text-sm bg-zinc-950/40 px-3 py-1.5 rounded-lg border border-zinc-800/80">
                    <BarChart3 className="h-4 w-4 text-indigo-400" />
                    <span className="font-semibold text-zinc-200">{clicksCount}</span> Clicks
                </div>

                {/* Switch de visibilidad */}
                <button onClick={handleToggleActive}
                    disabled={isPending}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors outline-none ${isActive ? "bg-indigo-500" : "bg-zinc-800"}`}
                >
                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isActive ? "translate-x-6" : "translate-x-1"}`} />
                </button>

                {/* Boton de Borrar */}
                <button
                    onClick={handleDelete}
                    disabled={isPending}
                    className="rounded-lg p-2 text-zinc-500 hover:bg-zinc-800/50 hover:text-red-400 transition-all">
                    <Trash2 className="h-4 w-4" />
                </button>
            </div>
        </div>
    );
}