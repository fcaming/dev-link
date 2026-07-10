"use client"

import { logoutUser } from "@/app/actions/authActions"
import { useRouter } from "next/navigation"
import { LogOut } from "lucide-react"
import { useTransition } from "react"

export default function LogoutButton() {
    const router = useRouter();

    const [isPending, startTransition] = useTransition();

    const handleLogout = () => {
        startTransition(async () => {
            const res = await logoutUser();

            if (res.success) {
                router.push("/login");
                router.refresh();
            }
        });
    }

    return (
        <button
            onClick={handleLogout}
            disabled={isPending}
            className="flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-2.5 text-sm font-medium text-zinc-300 transition-all hover:bg-zinc-800/80 hover:text-red-400 disabled:opacity-50"
        >
            <LogOut className="h-4 w-4" />
            {isPending ? "Saliendo..." : "Cerrar Sesión"}
        </button>
    );
}