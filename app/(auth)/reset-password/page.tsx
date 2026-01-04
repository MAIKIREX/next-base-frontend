"use client"

import { Suspense } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { AuthShell } from "@/components/layout/AuthShell"
import { ResetPasswordForm } from "@/features/auth/components/ResetPasswordForm"
import { useResetToken } from "@/features/auth/hooks/useResetToken"
import { Spinner } from "@/components/ui/spinner"
import { AlertCircle } from "lucide-react"

function ResetPasswordContent() {
  const searchParams = useSearchParams()
  const token = searchParams.get("token")
  const { isValid, loading } = useResetToken(token)

  if (loading) {
    return (
      <AuthShell>
        <div className="flex flex-col items-center justify-center py-12">
          <Spinner className="h-8 w-8" />
          <p className="mt-4 text-sm text-neutral-600">Validando token...</p>
        </div>
      </AuthShell>
    )
  }

  if (!isValid || !token) {
    return (
      <AuthShell>
        <div className="flex flex-col items-center justify-center py-8">
          <div className="rounded-full bg-rose-100 p-3">
            <AlertCircle className="h-6 w-6 text-rose-600" />
          </div>
          <h4 className="mt-4 text-xl font-semibold text-neutral-900">Token inválido o expirado</h4>
          <p className="mt-2 text-center text-sm text-neutral-600">
            El enlace de recuperación no es válido o ha expirado.
          </p>
          <Link
            href="/forgot-password"
            className="mt-6 rounded-2xl bg-[#18405B] px-6 py-3 text-sm font-semibold text-white hover:brightness-110"
          >
            Solicitar nuevo enlace
          </Link>
        </div>
      </AuthShell>
    )
  }

  return (
    <AuthShell>
      <ResetPasswordForm token={token} />
    </AuthShell>
  )
}

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <AuthShell>
          <div className="flex flex-col items-center justify-center py-12">
            <Spinner className="h-8 w-8" />
          </div>
        </AuthShell>
      }
    >
      <ResetPasswordContent />
    </Suspense>
  )
}
