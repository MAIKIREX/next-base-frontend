import Link from "next/link"
import { ArrowRight, Shield, Lock, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFFEFA] to-[#F4F7F9]">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-[#18405B]" />
            <span className="text-xl font-semibold text-neutral-900">Auth Starter</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" className="text-neutral-700 hover:text-neutral-900">
                Iniciar sesión
              </Button>
            </Link>
            <Link href="/register">
              <Button className="bg-[#18405B] hover:brightness-110">Comenzar</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white/60 px-4 py-2 text-sm font-medium text-neutral-700 backdrop-blur">
            <Shield className="h-4 w-4 text-[#18405B]" />
            Sistema de autenticación moderno y seguro
          </div>

          <h1 className="mt-8 text-5xl font-bold tracking-tight text-neutral-900 sm:text-6xl text-balance">
            Autenticación completa lista para usar
          </h1>

          <p className="mt-6 text-lg leading-8 text-neutral-600 max-w-2xl mx-auto text-pretty">
            Sistema de autenticación completo con login, registro, recuperación de contraseña y dashboard protegido.
            Todo con las mejores prácticas de seguridad.
          </p>

          <div className="mt-10 flex items-center justify-center gap-4">
            <Link href="/register">
              <Button className="bg-[#18405B] hover:brightness-110 h-12 px-8 text-base group">
                Crear cuenta
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="outline" className="h-12 px-8 text-base bg-transparent">
                Iniciar sesión
              </Button>
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="mx-auto mt-24 grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-3">
          <div className="rounded-3xl border border-neutral-200 bg-white/60 p-8 backdrop-blur">
            <div className="rounded-2xl bg-[#18405B]/10 p-3 w-fit">
              <Lock className="h-6 w-6 text-[#18405B]" />
            </div>
            <h3 className="mt-4 text-xl font-semibold text-neutral-900">Seguridad robusta</h3>
            <p className="mt-2 text-sm text-neutral-600">
              Implementación con las mejores prácticas de seguridad y encriptación.
            </p>
          </div>

          <div className="rounded-3xl border border-neutral-200 bg-white/60 p-8 backdrop-blur">
            <div className="rounded-2xl bg-[#18405B]/10 p-3 w-fit">
              <Zap className="h-6 w-6 text-[#18405B]" />
            </div>
            <h3 className="mt-4 text-xl font-semibold text-neutral-900">Rápido y moderno</h3>
            <p className="mt-2 text-sm text-neutral-600">Interfaz fluida con animaciones suaves y diseño responsivo.</p>
          </div>

          <div className="rounded-3xl border border-neutral-200 bg-white/60 p-8 backdrop-blur">
            <div className="rounded-2xl bg-[#18405B]/10 p-3 w-fit">
              <Shield className="h-6 w-6 text-[#18405B]" />
            </div>
            <h3 className="mt-4 text-xl font-semibold text-neutral-900">Protección completa</h3>
            <p className="mt-2 text-sm text-neutral-600">
              Rutas protegidas, recuperación de contraseña y gestión de sesiones.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-12">
        <div className="border-t border-neutral-200 pt-8 text-center text-sm text-neutral-600">
          <p>Auth Starter - Sistema de autenticación moderno con Next.js</p>
        </div>
      </footer>
    </div>
  )
}
