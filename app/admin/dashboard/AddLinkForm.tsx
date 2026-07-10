"use client"

import { useState } from "react"
import { createLink } from "@/app/actions/linkActions"
import { Plus, Link2 } from "lucide-react"

export default function AddLinkForm() {

    const [title, setTitle] = useState("");
    const [url, setUrl] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true)
        setError(null)

        const res = await createLink(title, url);

        if (res.success) {
            setTitle("")
            setUrl("")
        } else {
            setError(res.error || "Ocurrió un error")
        }
        setIsLoading(false)
    };

    return (
        <form onSubmit={handleSubmit} className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6 backdrop-blur-md">
            <h2 className="">
                <Link2 className="h-5 w-5 text-indigo-400" />
            </h2>

            {error && (
                <div className="mb-4 rounded-lg">
                    {error}
                </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
                <div>
                    <label htmlFor="" className="block text-xs font-medium uppercase tracking-wider text-zinc-400"> Titulo del Enlace </label>
                    <input type="text"
                        required
                        placeholder="ej: Mi Portfolio"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        disabled={isLoading}
                        className="mt-2 w-full rounded-xl border border-zinc-800 bg-zinc-950/50 px-4 py-2.5 text-sm text-zinc-100 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 disabled:opacity-50"
                    />
                </div>

                <div>
                    <label htmlFor="">URL del Enlace</label>
                    <input type="text"
                        required
                        placeholder="ej: github.com/tu-usuario"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        disabled={isLoading}
                        className="mt-2 w-full rounded-xl border border-zinc-800 bg-zinc-950/50 px-4 py-2.5 text-sm text-zinc-100 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 disabled:opacity-50"
                    />
                </div>
            </div>

            <button
                type="submit"
                disabled={isLoading}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-indigo-500 to-purple-500 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:from-indigo-600 hover:to-purple-600 disabled:opacity-50"
            >
                <Plus className="h-4 w-4" />
                {isLoading ? "Guardando..." : "Agregar Enlace"}
            </button>
        </form>
    );

}