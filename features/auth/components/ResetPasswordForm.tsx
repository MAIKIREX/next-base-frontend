"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Lock, ArrowRight } from "lucide-react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { toast } from "react-toastify"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { FieldError } from "@/components/ui/FieldError" // updated import path to match the actual filename "FieldError.tsx"
import { authService } from "../services/auth.service"

const resetSchema = z
  .object({
    newPassword: z.string().min(8, "La contraseña debe tener al menos 8 caracteres"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Las contraseñas no coinciden",
    path: ["confirmPassword"],
  })

type ResetFormData = z.infer<typeof resetSchema>

interface ResetPasswordFormProps {
  token: string
}

export function ResetPasswordForm({ token }: ResetPasswordFormProps) {
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetFormData>({
    resolver: zodResolver(resetSchema),
  })

  const onSubmit = async (data: ResetFormData) => {
    setLoading(true)
    try {
      await authService.resetPassword({
        token,
        newPassword: data.newPassword,
      })
      toast.success("Contraseña actualizada exitosamente")
      router.push("/login")
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Error al restablecer contraseña")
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
          <h4 className="mt-2 text-2xl font-semibold tracking-tight text-neutral-900">Nueva contraseña</h4>
          <p className="mt-1 text-sm text-neutral-500">Ingresa tu nueva contraseña</p>
        </div>

        <span className="rounded-full bg-neutral-900 px-4 py-2 text-[11px] font-semibold text-white">Reset</span>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
        {/* New Password */}
        <div className="space-y-2">
          <label className="text-xs font-medium text-neutral-600">Nueva contraseña</label>
          <div className="flex items-center gap-2 rounded-2xl border border-neutral-200 bg-white px-3 py-2.5 ring-offset-2 transition focus-within:border-neutral-900 focus-within:ring-2 focus-within:ring-neutral-900/10">
            <Lock className="h-4 w-4 text-neutral-500" />
            <Input
              type="password"
              placeholder="••••••••"
              className="border-0 shadow-none focus-visible:ring-0 p-0 h-auto"
              {...register("newPassword")}
            />
          </div>
          <FieldError message={errors.newPassword?.message} />
        </div>

        {/* Confirm Password */}
        <div className="space-y-2">
          <label className="text-xs font-medium text-neutral-600">Confirmar contraseña</label>
          <div className="flex items-center gap-2 rounded-2xl border border-neutral-200 bg-white px-3 py-2.5 ring-offset-2 transition focus-within:border-neutral-900 focus-within:ring-2 focus-within:ring-neutral-900/10">
            <Lock className="h-4 w-4 text-neutral-500" />
            <Input
              type="password"
              placeholder="••••••••"
              className="border-0 shadow-none focus-visible:ring-0 p-0 h-auto"
              {...register("confirmPassword")}
            />
          </div>
          <FieldError message={errors.confirmPassword?.message} />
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
                  Actualizando...
                </>
              ) : (
                <>
                  Actualizar contraseña <ArrowRight className="h-4 w-4" />
                </>
              )}
            </span>
          </Button>
        </motion.div>
      </form>
    </div>
  )
}
