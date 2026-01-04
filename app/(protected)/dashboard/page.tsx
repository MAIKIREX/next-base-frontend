"use client"

import { useRouter } from "next/navigation"
import { useAuthStore } from "@/store/auth.store"
import { Button } from "@/components/ui/button"
import { LogOut, User, Shield, Key } from "lucide-react"
import { motion } from "framer-motion"

export default function DashboardPage() {
  const router = useRouter()
  const { token, user, logout } = useAuthStore()

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFFEFA] to-[#F4F7F9]">
      {/* Header */}
      <header className="border-b border-neutral-200 bg-white/60 backdrop-blur">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-[#18405B]" />
              <span className="text-xl font-semibold text-neutral-900">Auth Starter</span>
            </div>
            <Button onClick={handleLogout} variant="ghost" className="text-neutral-700 hover:text-neutral-900">
              <LogOut className="h-4 w-4" />
              Cerrar sesión
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-4xl"
        >
          {/* Welcome Card */}
          <div className="rounded-3xl border border-neutral-200 bg-white/80 p-8 shadow-lg backdrop-blur">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-neutral-900">Bienvenido al Dashboard</h1>
                <p className="mt-2 text-neutral-600">Has iniciado sesión correctamente en tu cuenta protegida.</p>
              </div>
              <div className="rounded-full bg-green-100 p-3">
                <Shield className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>

          {/* User Info */}
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-neutral-200 bg-white/60 p-6 backdrop-blur">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-[#18405B]/10 p-3">
                  <User className="h-5 w-5 text-[#18405B]" />
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-500">Usuario</p>
                  <p className="text-lg font-semibold text-neutral-900">
                    {user ? `${user.profile.name} ${user.profile.lastname}` : "Usuario"}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-neutral-200 bg-white/60 p-6 backdrop-blur">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-[#18405B]/10 p-3">
                  <Shield className="h-5 w-5 text-[#18405B]" />
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-500">Rol</p>
                  <p className="text-lg font-semibold text-neutral-900 capitalize">{user?.role || "user"}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Token Info (Debug) */}
          <div className="mt-8 rounded-2xl border border-neutral-200 bg-white/60 p-6 backdrop-blur">
            <div className="flex items-start gap-3">
              <div className="rounded-xl bg-[#18405B]/10 p-3">
                <Key className="h-5 w-5 text-[#18405B]" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-neutral-500">Token de sesión (Debug)</p>
                <p className="mt-1 break-all font-mono text-xs text-neutral-700">
                  {token ? `${token.substring(0, 50)}...` : "No token"}
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 rounded-2xl border border-neutral-200 bg-white/60 p-6 backdrop-blur">
            <h3 className="text-lg font-semibold text-neutral-900">Acciones rápidas</h3>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button className="bg-[#18405B] hover:brightness-110">Ver perfil</Button>
              <Button variant="outline">Configuración</Button>
              <Button variant="outline" onClick={handleLogout}>
                <LogOut className="h-4 w-4" />
                Cerrar sesión
              </Button>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  )
}
