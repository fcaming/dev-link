"use client"

import { useRouter } from "next/navigation"
import { useActionState, useEffect } from "react"
import Link from "next/link"
import { registerUser } from "../actions/authActions"
import { UserPlus } from "lucide-react"
import NavBar from "../components/NavBar"

export default function RegisterPage() {
    const router = useRouter();

    const [state, formAction, isPending] = useActionState(registerUser, {
        success: false,
        error: null
    });

    useEffect(() => {
        if (state?.success) {
            router.push("/login?registered=true");
        }
    }, [state, router]);

    return (
        <>
            <NavBar
                isLogin={true}
                isRegister={false}
            />
            <div className="flex min-h-screen items-center justify-center bg-zinc-950 px-4 font-sans text-zinc-100 selection:bg-indigo-500 selection:text-white relative overflow-hidden">
                <div className="absolute top-1/4 left-1/4 -z-10 h-72 w-72 rounded-full bg-indigo-600/10 blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 -z-10 h-72 w-72 rounded-full bg-purple-600/10 blur-3xl" />
                <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-900/60 p-8 backdrop-blur-xl shadow-2xl transition-all duration-300 hover:border-zinc-700/80">
                    <div className="mb-8 text-center">
                        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-tr from-indigo-500 to-purple-500 shadow-lg shadow-indigo-500/25">
                            <UserPlus className="h-6 w-6 text-white" />
                        </div>
                        <h1 className="text-3xl font-bold tracking-tight bg-linear-to-r from-indigo-200 via-zinc-100 to-purple-200 bg-clip-text text-transparent">
                            Crea tu perfil
                        </h1>
                        <p className="mt-2 text-sm text-zinc-400">
                            Regístrate para empezar a compartir tus enlaces profesionales
                        </p>
                    </div>
                    <form action={formAction} className="space-y-4">
                        {state?.error && (
                            <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400 animate-in fade-in slide-in-from-top-1 duration-200">
                                {state.error}
                            </div>
                        )}
                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                                Nombre de Usuario (Username)
                            </label>
                            <input
                                name="username"
                                type="text"
                                required
                                placeholder="ej: flaviodev"
                                disabled={isPending}
                                className="mt-2 w-full rounded-xl border border-zinc-800 bg-zinc-950/50 px-4 py-3 text-sm outline-none transition-all duration-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 disabled:opacity-50"
                            />
                            <p className="mt-1 text-[11px] text-zinc-500">
                                Tu URL pública será: localhost:3000/tu-usuario
                            </p>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                                Nombre Completo (Opcional)
                            </label>
                            <input
                                name="name"
                                type="text"
                                placeholder="ej: Flavio Campos"
                                disabled={isPending}
                                className="mt-2 w-full rounded-xl border border-zinc-800 bg-zinc-950/50 px-4 py-3 text-sm outline-none transition-all duration-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 disabled:opacity-50"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                                Correo Electrónico
                            </label>
                            <input
                                name="email"
                                type="email"
                                required
                                placeholder="ejemplo@correo.com"
                                disabled={isPending}
                                className="mt-2 w-full rounded-xl border border-zinc-800 bg-zinc-950/50 px-4 py-3 text-sm outline-none transition-all duration-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 disabled:opacity-50"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                                Contraseña
                            </label>
                            <input
                                name="password"
                                type="password"
                                required
                                placeholder="Min. 6 caracteres"
                                disabled={isPending}
                                className="mt-2 w-full rounded-xl border border-zinc-800 bg-zinc-950/50 px-4 py-3 text-sm outline-none transition-all duration-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 disabled:opacity-50"
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={isPending}
                            className="group relative flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:from-indigo-600 hover:to-purple-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 disabled:opacity-50"
                        >
                            {isPending ? (
                                <span className="flex items-center gap-2">
                                    <svg className="h-4 w-4 animate-spin text-white" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                    </svg>
                                    Creando cuenta...
                                </span>
                            ) : (
                                "Crear Cuenta"
                            )}
                        </button>
                    </form>
                    <p className="mt-6 text-center text-sm text-zinc-400">
                        ¿Ya tienes cuenta?{" "}
                        <Link href="/login" className="font-semibold text-indigo-400 hover:text-indigo-300 transition-colors">
                            Inicia sesión aquí
                        </Link>
                    </p>
                </div>
            </div>
        </>
    )
}