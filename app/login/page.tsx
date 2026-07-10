"use client"

import { useActionState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { loginUser } from "../actions/authActions"
import { LogIn } from "lucide-react"
import NavBar from "../components/NavBar"

export default function LoginPage() {
    const router = useRouter();

    const [state, formAction, isPending] = useActionState(loginUser, {
        success: false,
        error: null
    });

    useEffect(() => {
        if (state?.success) {
            router.push("/admin/dashboard");
            router.refresh(); // Refresca las rutas para que el middleware detecte la nueva cookie
        }
    }, [state, router]);

    return (
        <>
            <NavBar
                isLogin={false}
                isRegister={true}
            ></NavBar>
            <div className="flex min-h-screen items-center justify-center bg-zinc-950 px-4 font-sans text-zinc-100 selection:bg-indigo-500 selection:text-white relative overflow-hidden">
                {/* Luces de fondo (efecto gradiente difuminado) */}
                <div className="absolute top-1/4 left-1/4 -z-10 h-72 w-72 rounded-full bg-indigo-600/10 blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 -z-10 h-72 w-72 rounded-full bg-purple-600/10 blur-3xl" />

                <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-900/60 p-8 backdrop-blur-xl shadow-2xl transition-all duration-300 hover:border-zinc-700/80">
                    <div className="mb-8 text-center">
                        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-tr from-indigo-500 to-purple-500 shadow-lg shadow-indigo-500/25">
                            <LogIn className="h-6 w-6 text-white" />
                        </div>
                        <h1 className="text-3xl font-bold tracking-tight bg-linear-to-tr from-indigo-200 via-zinc-100 to-purple-200 bg-clip-text text-transparent">
                            Bienvenido de nuevo
                        </h1>
                        <p className="mt-2 text-sm text-zinc-400">
                            Ingresa tus credenciales para administrar tus enlaces
                        </p>
                    </div>

                    <form action={formAction} className="space-y-5">
                        {state?.error && (
                            <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400 animate-in slide-in-from-top-1 duration-200"> {state.error}</div>
                        )}

                        <div>
                            <label htmlFor="" className="block text-xs font-semibold uppercase tracking-wider text-zinc-400">Correo Electrónico</label>
                            <input type="email" name="email" required placeholder="ejemplo@correo.com"
                                disabled={isPending} className="mt-2 w-full rounded-xl border border-zinc-800 bg-zinc-950/50 px-4 py-3 text-sm outline-none transition-all duration-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 disabled:opacity-50" />
                        </div>

                        <div>
                            <div className="flex items-center justify-between">
                                <label htmlFor="" className="block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                                    Contraseña
                                </label>
                            </div>
                            <div>
                                <input type="password" name="password" required placeholder="***********" disabled={isPending} className="mt-2 w-full rounded-xl border border-zinc-800 bg-zinc-950/50 px-4 py-3 text-sm outline-none transition-all duration-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 disabled:opacity-50" />
                            </div>
                        </div>

                        <button type="submit" disabled={isPending} className="group relative flex w-full items-center justify-center rounded-xl bg-linear-to-r from-indigo-500 to-purple-500 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:from-indigo-600 hover:to-purple-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 disabled:opacity-50">
                            {isPending ? (
                                <span className="flex items-center gap-2">
                                    <svg className="h-4 w-4 animate-spin text-white" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path></path>
                                    </svg>
                                </span>
                            ) : ("Iniciar Sesión")}
                        </button>
                    </form>

                    <p className="mt-6 text-center text-sm text-zinc-400">
                        ¿No tienes una cuenta? {" "} <Link href="/register" className="font-semibold text-indigo-400 hover:text-indigo-300 transition-colors">Registrate aquí</Link>
                    </p>
                </div>
            </div></>
    );
}