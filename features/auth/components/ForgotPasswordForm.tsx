"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Mail, ArrowRight } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { toast } from "react-toastify"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { FieldError } from "@/components/ui/FieldError" // updated import path to match the actual filename "FieldError.tsx"
import { authService } from "../services/auth.service"

const forgotSchema = z.object({
  email: z.string().email("Email inválido"),
})

type ForgotFormData = z.infer<typeof forgotSchema>

export function ForgotPasswordForm() {
  const [loading, setLoading] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotFormData>({
    resolver: zodResolver(forgotSchema),
  })

  const onSubmit = async (data: ForgotFormData) => {
    setLoading(true)
    try {
      await authService.forgotPassword(data)
      toast.success("Si el correo existe, te llegará un enlace de recuperación")
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Error al enviar email de recuperación")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.20em] text-[#18405B]/80">Auth Starter</div>
          <h4 className="mt-2 text-2xl font-semibold tracking-tight text-neutral-900">Recuperar contraseña</h4>
          <p className="mt-1 text-sm text-neutral-500">Ingresa tu email y te enviaremos un enlace</p>
        </div>

        <span className="rounded-full bg-neutral-900 px-4 py-2 text-[11px] font-semibold text-white">Recovery</span>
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
                  Enviando...
                </>
              ) : (
                <>
                  Enviar enlace <ArrowRight className="h-4 w-4" />
                </>
              )}
            </span>
          </Button>
        </motion.div>

        {/* Back to login */}
        <p className="text-center text-sm text-neutral-600">
          <Link href="/login" className="text-[#18405B] font-medium hover:underline">
            Volver al inicio de sesión
          </Link>
        </p>
      </form>
    </div>
  )
}
