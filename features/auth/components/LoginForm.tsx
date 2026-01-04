"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Mail, Lock, ArrowRight } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { FieldError } from "@/components/ui/FieldError" // updated import path to match the actual filename "FieldError.tsx"
import { useAuth } from "../hooks/useAuth"

const loginSchema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(1, "La contraseña es requerida"),
  remember: z.boolean().optional(),
})

type LoginFormData = z.infer<typeof loginSchema>

export function LoginForm() {
  const { login, loading } = useAuth()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "", remember: true },
  })

  const onSubmit = (data: LoginFormData) => {
    login({ email: data.email, password: data.password })
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.20em] text-[#18405B]/80">Auth Starter</div>
          <h4 className="mt-2 text-2xl font-semibold tracking-tight text-neutral-900">Iniciar sesión</h4>
          <p className="mt-1 text-sm text-neutral-500">Ingresa tus credenciales para continuar</p>
        </div>

        <span className="rounded-full bg-neutral-900 px-4 py-2 text-[11px] font-semibold text-white">Sign in</span>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
        {/* Email */}
        <div className="space-y-2">
          <label className="text-xs font-medium text-neutral-600">Email</label>
          <div className="flex items-center gap-2 rounded-2xl border border-neutral-200 bg-white px-3 py-2.5 ring-offset-2 transition focus-within:border-neutral-900 focus-within:ring-2 focus-within:ring-neutral-900/10">
            <Mail className="h-4 w-4 text-neutral-500" />
            <Input
              type="email"
              placeholder="tu@email.com"
              className="border-0 shadow-none focus-visible:ring-0 p-0 h-auto"
              {...register("email")}
            />
          </div>
          <FieldError message={errors.email?.message} />
        </div>

        {/* Password */}
        <div className="space-y-2">
          <label className="text-xs font-medium text-neutral-600">Contraseña</label>
          <div className="flex items-center gap-2 rounded-2xl border border-neutral-200 bg-white px-3 py-2.5 ring-offset-2 transition focus-within:border-neutral-900 focus-within:ring-2 focus-within:ring-neutral-900/10">
            <Lock className="h-4 w-4 text-neutral-500" />
            <Input
              type="password"
              placeholder="••••••••"
              className="border-0 shadow-none focus-visible:ring-0 p-0 h-auto"
              {...register("password")}
            />
          </div>
          <FieldError message={errors.password?.message} />
        </div>

        {/* Remember me & Forgot password */}
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" className="rounded border-neutral-300" {...register("remember")} />
            <span className="text-neutral-600">Recordarme</span>
          </label>
          <Link href="/forgot-password" className="text-[#18405B] hover:underline">
            ¿Olvidaste tu contraseña?
          </Link>
        </div>

        {/* Submit button */}
        <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.99 }}>
          <Button
            type="submit"
            disabled={loading}
            className="group relative w-full overflow-hidden rounded-2xl bg-[#18405B] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:brightness-110"
          >
            <span className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.20),transparent_55%)]" />
            <span className="relative inline-flex items-center justify-center gap-2">
              {loading ? (
                <>
                  <Spinner className="h-4 w-4" />
                  Iniciando sesión...
                </>
              ) : (
                <>
                  Iniciar sesión <ArrowRight className="h-4 w-4" />
                </>
              )}
            </span>
          </Button>
        </motion.div>

        {/* Register link */}
        <p className="text-center text-sm text-neutral-600">
          ¿No tienes cuenta?{" "}
          <Link href="/register" className="text-[#18405B] font-medium hover:underline">
            Regístrate
          </Link>
        </p>
      </form>
    </div>
  )
}
