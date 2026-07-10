import { ArrowRight, Link2, BarChart3, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link"
import NavBar from "./components/NavBar";

export default function Home() {
  return (
    <>
      {/* Header / Navbar */}
      <NavBar
        isLogin={true}
        isRegister={true}
      ></NavBar>
      <div className="flex min-h-screen flex-col bg-zinc-950 font-sans text-zinc-100 relative overflow-hidden">
        {/* Gradientes decorativos */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -z-10 h-125 w-full max-w-7xl rounded-full bg-linear-to-b from-indigo-500/10 via-purple-500/50 to-transparent blur-3xl" />

        {/* Hero Section */}

        <main className="flex-1 flex flex-col items-center justify-center px-6 py-20 text-center max-w-4xl mx-auto z-10">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 px-3 py-1.5 text-xs font-semibold text-indigo-400 mb-6">
            <Sparkles className="h-3.5 w-3.5" />
            My project
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl bg-linear-to-b from-zinc-100 via-zinc-200 to-zinc-500 bg-clip-text text-transparent leading-tight">
            Un único enlace para reunir <br className="hidden sm:inline" />
            <span className="bg-linear-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              todo tu perfil profesional
            </span>
          </h1>

          <p className="mt-6 text-lg text-zinc-400 max-w-2xl leading-relaxed">
            Crea tu página personalizada de enlaces de desarrollador, realiza seguimiento de clics y analiza el origen de tu tráfico con analíticas integradas en tiempo real.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Link
              href="/register"
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-indigo-500/20 hover:from-indigo-600 hover:to-purple-600 transition-all hover:scale-[1.02]"
            >
              Comenzar Gratis
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/login"
              className="flex items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/30 px-8 py-3.5 text-base font-semibold text-zinc-300 backdrop-blur-sm transition-all hover:bg-zinc-800/80"
            >
              Acceder a mi panel
            </Link>
          </div>
          {/* Feature Highlights */}
          <div className="mt-24 grid gap-6 sm:grid-cols-3 text-left w-full">
            <div className="rounded-2xl border border-zinc-900 bg-zinc-900/20 p-6 backdrop-blur-sm">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/10">
                <Link2 className="h-5 w-5" />
              </div>
              <h3 className="text-base font-semibold text-zinc-200">Enlaces Ilimitados</h3>
              <p className="mt-2 text-sm text-zinc-500 leading-relaxed">
                Agrega, edita y ordena tus redes sociales, proyectos y blogs fácilmente.
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-900 bg-zinc-900/20 p-6 backdrop-blur-sm">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/10">
                <BarChart3 className="h-5 w-5" />
              </div>
              <h3 className="text-base font-semibold text-zinc-200">Click Tracking</h3>
              <p className="mt-2 text-sm text-zinc-500 leading-relaxed">
                Métricas e históricos semanales detallados para saber cuál enlace despierta mayor interés.
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-900 bg-zinc-900/20 p-6 backdrop-blur-sm">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/10 text-green-400 border border-green-500/10">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="text-base font-semibold text-zinc-200">Autenticación Cookies</h3>
              <p className="mt-2 text-sm text-zinc-500 leading-relaxed">
                Sesiones protegidas con tokens JWT en cookies httpOnly seguras frente a ataques XSS.
              </p>
            </div>
          </div>

        </main>
      </div>
    </>
  );
}
