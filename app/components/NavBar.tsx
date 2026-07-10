import { Link2 } from "lucide-react";
import Link from "next/link"

export default function NavBar({ isLogin, isRegister }: { isLogin: boolean, isRegister: boolean }) {
    return (<>
        <header className="mx-auto w-full max-w-7-xl px-6 py-6 flex items-center border-b border-zinc-900 bg-zinc-900/20 justify-between backdrop-blur-md sticky top-0 z-50">
            <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-linear-to-r from-indigo-500 to-purple-500 shadow-md">
                    <Link2 className="h-5 w-5 text-white" />
                </div>
                <Link
                    href={"/"}
                    className="text-xl font-bold bg-linear-to-r from-indigo-200 to-zinc-100 bg-clip-text text-transparent">
                    DevLink
                </Link>
            </div>

            <div className="flex items-center gap-4">
                {isLogin ? <Link href="login"
                    className="rounded-xl bg-zinc-900 border border-zinc-800 px-4 py-2 text-sm font-semibold text-zinc-200 transition-all hover:bg-zinc-800">
                    Iniciar Sesión
                </Link> : ""}
                {isRegister ? <Link
                    href="/register"
                    className="rounded-xl bg-zinc-900 border border-zinc-800 px-4 py-2 text-sm font-semibold text-zinc-200 transition-all hover:bg-zinc-800"
                >
                    Registrarse
                </Link> : ""}
            </div>
        </header></>);
}