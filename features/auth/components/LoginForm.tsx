"use client"

import { useEffect, useMemo, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import Image from "next/image"
import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowLeft, ArrowRight, Eye, EyeOff, Lock, Mail } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { FieldError } from "@/components/ui/FieldError"
import { useAuth } from "../hooks/useAuth"

const loginSchema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(1, "La contraseña es requerida"),
  remember: z.boolean().optional(),
})

type LoginFormData = z.infer<typeof loginSchema>

export function LoginForm() {
  // ====== Carousel (como en pasted.txt) ======
  const slides = useMemo(
    () => [
      {
        title: "Diseño premium, limpio y rápido",
        desc: "Carrusel con narrativa visual + login por pasos para una UX moderna.",
        img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80",
      },
      {
        title: "Tu marca, tu identidad",
        desc: "Acentos en azul con un look claro y profesional.",
        img: "https://images.unsplash.com/photo-1526378722484-bd91ca387e72?auto=format&fit=crop&w=1600&q=80",
      },
      {
        title: "Animaciones con propósito",
        desc: "Transiciones suaves entre slides y steps: elegante, no invasivo.",
        img: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=1600&q=80",
      },
    ],
    []
  )

  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveSlide((s) => (s + 1) % slides.length)
    }, 6500)
    return () => window.clearInterval(id)
  }, [slides.length])

  // ====== Stepper (Email -> Password) ======
  const [step, setStep] = useState<1 | 2>(1)
  const [showPass, setShowPass] = useState(false)
  const [banner, setBanner] = useState<{ type: "ok" | "err"; text: string } | null>(null)

  const progress = step === 1 ? 50 : 100

  const { login, loading } = useAuth()

  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "", remember: true },
    mode: "onTouched",
  })

  async function nextStep() {
    setBanner(null)
    const ok = await trigger(["email"])
    if (!ok) return
    setStep(2)
  }

  function prevStep() {
    setBanner(null)
    setStep(1)
  }

  const onSubmit = async (data: LoginFormData) => {
    setBanner(null)
    try {
      // si tu useAuth maneja errores internamente, esto igual funciona.
      // si login retorna Promise y lanza error, mostramos banner.
      await login({ email: data.email, password: data.password })
      // opcional: banner ok (si tú rediriges al loguear, quizá ni se vea)
      // setBanner({ type: "ok", text: "¡Bienvenido!" })
    } catch (e: any) {
      setBanner({
        type: "err",
        text: e?.message || "Credenciales inválidas. Intenta nuevamente.",
      })
    }
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="relative overflow-hidden rounded-[32px] border border-neutral-200 bg-[#FFFEFA] shadow-[0_30px_90px_rgba(0,0,0,0.10)]"
      >
        {/* Soft premium background */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(24,64,91,0.10),transparent_55%)]" />
          <div className="absolute inset-0 opacity-[0.05] [background-image:linear-gradient(to_right,rgba(0,0,0,0.28)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.28)_1px,transparent_1px)] [background-size:52px_52px]" />
        </div>

        <div className="relative grid grid-cols-1 lg:grid-cols-2">
          {/* LEFT: Carousel */}
          <div className="relative min-h-[300px] lg:min-h-[640px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.55, ease: "easeOut" }}
                className="absolute inset-0"
              >
                <Image
                  src={slides[activeSlide].img}
                  alt={slides[activeSlide].title}
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/22 to-black/10" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.18),transparent_55%)]" />
              </motion.div>
            </AnimatePresence>

            {/* Copy */}
            <div className="absolute bottom-7 left-7 right-7 max-w-xl">
              <motion.h3
                key={`t-${activeSlide}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="text-3xl font-semibold tracking-tight text-white sm:text-4xl"
              >
                {slides[activeSlide].title}
              </motion.h3>

              <motion.p
                key={`d-${activeSlide}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: "easeOut", delay: 0.05 }}
                className="mt-2 max-w-md text-sm text-white/80"
              >
                {slides[activeSlide].desc}
              </motion.p>

              {/* Indicators */}
              <div className="mt-5 flex items-center gap-2">
                {slides.map((_, i) => {
                  const active = i === activeSlide
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setActiveSlide(i)}
                      className={[
                        "h-1.5 rounded-full transition",
                        active ? "w-10 bg-white/90" : "w-4 bg-white/40 hover:bg-white/55",
                      ].join(" ")}
                      aria-label={`Slide ${i + 1}`}
                    />
                  )
                })}
              </div>
            </div>
          </div>

          {/* RIGHT: Step Form */}
          <div className="relative flex items-center justify-center p-6 sm:p-10 lg:p-12">
            <div className="w-full max-w-md">
              <div className="rounded-[28px] border border-neutral-200 bg-white/75 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.12)] backdrop-blur-xl sm:p-8">
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.20em] text-[#18405B]/80">
                      Auth Starter
                    </div>
                    <h4 className="mt-2 text-2xl font-semibold tracking-tight text-neutral-900">
                      Iniciar sesión
                    </h4>
                    <p className="mt-1 text-sm text-neutral-500">Paso {step} de 2</p>
                  </div>

                  <span className="rounded-full bg-neutral-900 px-4 py-2 text-[11px] font-semibold text-white">
                    Sign in
                  </span>
                </div>

                {/* Progress */}
                <div className="mt-5">
                  <div className="h-2 w-full rounded-full bg-neutral-200">
                    <motion.div
                      initial={false}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                      className="h-2 rounded-full bg-[#18405B]"
                    />
                  </div>
                </div>

                {/* Banner */}
                <AnimatePresence>
                  {banner && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className={[
                        "mt-5 rounded-2xl border px-4 py-3 text-sm",
                        banner.type === "ok"
                          ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                          : "border-rose-200 bg-rose-50 text-rose-900",
                      ].join(" ")}
                    >
                      {banner.text}
                    </motion.div>
                  )}
                </AnimatePresence>

                <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
                  <AnimatePresence mode="wait">
                    {/* STEP 1: Email */}
                    {step === 1 && (
                      <motion.div
                        key="step-email"
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -16 }}
                        transition={{ duration: 0.35, ease: "easeOut" }}
                        className="space-y-4"
                      >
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

                        <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.99 }}>
                          <Button
                            type="button"
                            onClick={nextStep}
                            className="group relative w-full overflow-hidden rounded-2xl bg-[#18405B] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:brightness-110"
                          >
                            <span className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.20),transparent_55%)]" />
                            <span className="relative inline-flex items-center justify-center gap-2">
                              Continuar <ArrowRight className="h-4 w-4" />
                            </span>
                          </Button>
                        </motion.div>

                        <p className="text-center text-sm text-neutral-600">
                          ¿No tienes cuenta?{" "}
                          <Link href="/register" className="text-[#18405B] font-medium hover:underline">
                            Regístrate
                          </Link>
                        </p>
                      </motion.div>
                    )}

                    {/* STEP 2: Password + Remember + Submit */}
                    {step === 2 && (
                      <motion.div
                        key="step-password"
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -16 }}
                        transition={{ duration: 0.35, ease: "easeOut" }}
                        className="space-y-4"
                      >
                        <div className="space-y-2">
                          <label className="text-xs font-medium text-neutral-600">Contraseña</label>
                          <div className="flex items-center gap-2 rounded-2xl border border-neutral-200 bg-white px-3 py-2.5 ring-offset-2 transition focus-within:border-neutral-900 focus-within:ring-2 focus-within:ring-neutral-900/10">
                            <Lock className="h-4 w-4 text-neutral-500" />
                            <Input
                              type={showPass ? "text" : "password"}
                              placeholder="••••••••"
                              className="border-0 shadow-none focus-visible:ring-0 p-0 h-auto"
                              {...register("password")}
                            />
                            <button
                              type="button"
                              onClick={() => setShowPass((v) => !v)}
                              className="grid h-9 w-9 place-items-center rounded-xl text-neutral-600 hover:bg-neutral-50"
                              aria-label={showPass ? "Ocultar contraseña" : "Mostrar contraseña"}
                            >
                              {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </button>
                          </div>
                          <FieldError message={errors.password?.message} />
                        </div>

                        <div className="flex items-center justify-between text-sm">
                          <label className="flex items-center gap-2">
                            <input type="checkbox" className="rounded border-neutral-300" {...register("remember")} />
                            <span className="text-neutral-600">Recordarme</span>
                          </label>
                          <Link href="/forgot-password" className="text-[#18405B] hover:underline">
                            ¿Olvidaste tu contraseña?
                          </Link>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <button
                            type="button"
                            onClick={prevStep}
                            className="flex items-center justify-center gap-2 rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm font-semibold text-neutral-900 hover:bg-neutral-50"
                          >
                            <ArrowLeft className="h-4 w-4" />
                            Atrás
                          </button>

                          <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.99 }}>
                            <Button
                              type="submit"
                              disabled={loading}
                              onClick={async () => {
                                setBanner(null)
                                const ok = await trigger(["password"])
                                if (!ok) return
                              }}
                              className="group relative w-full overflow-hidden rounded-2xl bg-[#18405B] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:brightness-110 disabled:opacity-70"
                            >
                              <span className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.20),transparent_55%)]" />
                              <span className="relative inline-flex items-center justify-center gap-2">
                                {loading ? (
                                  <>
                                    <Spinner className="h-4 w-4" />
                                    Iniciando...
                                  </>
                                ) : (
                                  <>
                                    Iniciar sesión <ArrowRight className="h-4 w-4" />
                                  </>
                                )}
                              </span>
                            </Button>
                          </motion.div>
                        </div>

                        <p className="pt-2 text-center text-xs text-neutral-500">
                          UX por pasos · Carrusel visual ✨
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
