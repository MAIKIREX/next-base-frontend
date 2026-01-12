"use client"

import { useEffect, useMemo, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { AnimatePresence, motion } from "framer-motion"
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  User,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { FieldError } from "@/components/ui/FieldError"
import { useAuth } from "../hooks/useAuth"

const registerSchema = z
  .object({
    name: z.string().min(1, "El nombre es requerido"),
    lastname: z.string().min(1, "El apellido es requerido"),
    email: z.string().email("Email inválido"),
    password: z.string().min(8, "La contraseña debe tener al menos 8 caracteres"),
    confirmPassword: z.string(),
    role: z.enum(["admin", "user", "seller"]).optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Las contraseñas no coinciden",
    path: ["confirmPassword"],
  })

type RegisterFormData = z.infer<typeof registerSchema>

export function RegisterForm() {
  // ====== Carrusel (como tu doc) ======
  const slides = useMemo(
    () => [
      {
        title: "Crea tu cuenta en segundos",
        desc: "Registro por pasos con validación inteligente y UX premium.",
        img: "https://images.unsplash.com/photo-1556745757-8d76bdb6984b?auto=format&fit=crop&w=1600&q=80",
      },
      {
        title: "Seguridad y confianza",
        desc: "Contraseñas con indicador visual y flujo claro.",
        img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1600&q=80",
      },
      {
        title: "Diseño limpio, moderno y rápido",
        desc: "Animaciones suaves sin distraer al usuario.",
        img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80",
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

  // ====== Stepper Register ======
  const steps = useMemo(
    () => [
      { id: 1, label: "Perfil" },
      { id: 2, label: "Cuenta" },
      { id: 3, label: "Seguridad" },
    ],
    []
  )

  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [showPass, setShowPass] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [banner, setBanner] = useState<{ type: "ok" | "err"; text: string } | null>(null)

  const progress = step === 1 ? 34 : step === 2 ? 67 : 100

  const { register: registerUser, loading } = useAuth()

  const {
    register: rhfRegister,
    handleSubmit,
    trigger,
    watch,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      lastname: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: "user",
    },
    mode: "onTouched",
  })

  const pwd = watch("password") || ""
  const pwdStrength = useMemo(() => {
    let score = 0
    if (pwd.length >= 8) score++
    if (/[A-Z]/.test(pwd)) score++
    if (/[0-9]/.test(pwd)) score++
    if (/[^A-Za-z0-9]/.test(pwd)) score++
    return Math.min(score, 4)
  }, [pwd])

  const fieldsByStep: Record<number, (keyof RegisterFormData)[]> = {
    1: ["name", "lastname"],
    2: ["email", "role"],
    3: ["password", "confirmPassword"],
  }

  async function nextStep() {
    setBanner(null)
    const ok = await trigger(fieldsByStep[step] as any)
    if (!ok) return
    setStep((s) => (s < 3 ? ((s + 1) as 1 | 2 | 3) : s))
  }

  function prevStep() {
    setBanner(null)
    setStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3) : s))
  }

  async function goTo(next: 1 | 2 | 3) {
    setBanner(null)
    if (next < step) return setStep(next)

    // Validar todos los pasos previos
    const toValidate =
      next === 2
        ? fieldsByStep[1]
        : next === 3
        ? [...fieldsByStep[1], ...fieldsByStep[2]]
        : []

    const ok = await trigger(toValidate as any)
    if (!ok) return
    setStep(next)
  }

  const onSubmit = async (data: RegisterFormData) => {
    setBanner(null)
    try {
      await registerUser({
        email: data.email,
        password: data.password,
        profile: { name: data.name, lastname: data.lastname },
        role: data.role || "user",
      })
      // Si no rediriges inmediatamente, puedes activar esto:
      // setBanner({ type: "ok", text: "Cuenta creada correctamente ✅" })
    } catch (e: any) {
      setBanner({
        type: "err",
        text: e?.message || "No se pudo crear la cuenta. Intenta nuevamente.",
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
        {/* Fondo suave */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(24,64,91,0.10),transparent_55%)]" />
          <div className="absolute inset-0 opacity-[0.05] [background-image:linear-gradient(to_right,rgba(0,0,0,0.28)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.28)_1px,transparent_1px)] [background-size:52px_52px]" />
        </div>

        <div className="relative grid grid-cols-1 lg:grid-cols-2">
          {/* LEFT: Carrusel */}
          <div className="relative min-h-[300px] lg:min-h-[680px]">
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

            {/* Texto + indicadores */}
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

          {/* RIGHT: Card Register */}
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
                      Crear cuenta
                    </h4>
                    <p className="mt-1 text-sm text-neutral-500">
                      Paso {step} de 3 · Completa tus datos
                    </p>
                  </div>

                  <span className="rounded-full bg-neutral-900 px-4 py-2 text-[11px] font-semibold text-white">
                    Sign up
                  </span>
                </div>

                {/* Stepper pills */}
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  {steps.map((s) => {
                    const active = s.id === step
                    const done = s.id < step
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => goTo(s.id as 1 | 2 | 3)}
                        className={[
                          "flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition",
                          active
                            ? "border-[#18405B]/30 bg-[#18405B]/10 text-[#18405B]"
                            : done
                            ? "border-emerald-200 bg-emerald-50 text-emerald-900 hover:bg-emerald-50/70"
                            : "border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50",
                        ].join(" ")}
                      >
                        <span
                          className={[
                            "grid h-5 w-5 place-items-center rounded-full text-[11px]",
                            active
                              ? "bg-[#18405B] text-white"
                              : done
                              ? "bg-emerald-600 text-white"
                              : "bg-neutral-200 text-neutral-700",
                          ].join(" ")}
                        >
                          {done ? <ShieldCheck className="h-3.5 w-3.5" /> : s.id}
                        </span>
                        {s.label}
                      </button>
                    )
                  })}
                </div>

                {/* Progress */}
                <div className="mt-4">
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

                {/* FORM */}
                <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
                  <AnimatePresence mode="wait">
                    {/* STEP 1 */}
                    {step === 1 && (
                      <motion.div
                        key="reg-step-1"
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -16 }}
                        transition={{ duration: 0.35, ease: "easeOut" }}
                        className="space-y-4"
                      >
                        <div className="space-y-2">
                          <label className="text-xs font-medium text-neutral-600">Nombre</label>
                          <div className="flex items-center gap-2 rounded-2xl border border-neutral-200 bg-white px-3 py-2.5 ring-offset-2 transition focus-within:border-neutral-900 focus-within:ring-2 focus-within:ring-neutral-900/10">
                            <User className="h-4 w-4 text-neutral-500" />
                            <Input
                              type="text"
                              placeholder="Juan"
                              className="h-auto border-0 p-0 shadow-none focus-visible:ring-0"
                              {...rhfRegister("name")}
                            />
                          </div>
                          <FieldError message={errors.name?.message} />
                        </div>

                        <div className="space-y-2">
                          <label className="text-xs font-medium text-neutral-600">Apellido</label>
                          <div className="flex items-center gap-2 rounded-2xl border border-neutral-200 bg-white px-3 py-2.5 ring-offset-2 transition focus-within:border-neutral-900 focus-within:ring-2 focus-within:ring-neutral-900/10">
                            <User className="h-4 w-4 text-neutral-500" />
                            <Input
                              type="text"
                              placeholder="Pérez"
                              className="h-auto border-0 p-0 shadow-none focus-visible:ring-0"
                              {...rhfRegister("lastname")}
                            />
                          </div>
                          <FieldError message={errors.lastname?.message} />
                        </div>

                        <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.99 }}>
                          <Button
                            type="button"
                            onClick={nextStep}
                            className="group relative w-full overflow-hidden rounded-2xl bg-[#18405B] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:brightness-110"
                          >
                            <span className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.20),transparent_55%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                            <span className="relative inline-flex items-center justify-center gap-2">
                              Continuar <ArrowRight className="h-4 w-4" />
                            </span>
                          </Button>
                        </motion.div>
                      </motion.div>
                    )}

                    {/* STEP 2 */}
                    {step === 2 && (
                      <motion.div
                        key="reg-step-2"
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
                              className="h-auto border-0 p-0 shadow-none focus-visible:ring-0"
                              {...rhfRegister("email")}
                            />
                          </div>
                          <FieldError message={errors.email?.message} />
                        </div>

                        <div className="space-y-2">
                          <label className="text-xs font-medium text-neutral-600">Rol</label>
                          <select
                            className="w-full rounded-2xl border border-neutral-200 bg-white px-3 py-2.5 text-sm text-neutral-900 ring-offset-2 transition focus:border-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900/10"
                            {...rhfRegister("role")}
                          >
                            <option value="user">Usuario</option>
                            <option value="seller">Vendedor</option>
                            <option value="admin">Administrador</option>
                          </select>
                          <FieldError message={errors.role?.message} />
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
                              type="button"
                              onClick={nextStep}
                              className="group relative w-full overflow-hidden rounded-2xl bg-[#18405B] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:brightness-110"
                            >
                              <span className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.20),transparent_55%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                              <span className="relative inline-flex items-center justify-center gap-2">
                                Continuar <ArrowRight className="h-4 w-4" />
                              </span>
                            </Button>
                          </motion.div>
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 3 */}
                    {step === 3 && (
                      <motion.div
                        key="reg-step-3"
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
                              className="h-auto border-0 p-0 shadow-none focus-visible:ring-0"
                              {...rhfRegister("password")}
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

                          {/* Strength bar */}
                          <div className="mt-2">
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] font-medium text-neutral-500">
                                Seguridad de contraseña
                              </span>
                              <span className="text-[11px] font-semibold text-neutral-600">
                                {pwdStrength}/4
                              </span>
                            </div>
                            <div className="mt-1 h-1.5 w-full rounded-full bg-neutral-200">
                              <motion.div
                                initial={false}
                                animate={{ width: `${(pwdStrength / 4) * 100}%` }}
                                transition={{ duration: 0.25, ease: "easeOut" }}
                                className="h-1.5 rounded-full bg-[#18405B]"
                              />
                            </div>
                            <p className="mt-1 text-[11px] text-neutral-500">
                              Tip: mayúsculas, números y símbolos ayudan.
                            </p>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="text-xs font-medium text-neutral-600">Confirmar contraseña</label>
                          <div className="flex items-center gap-2 rounded-2xl border border-neutral-200 bg-white px-3 py-2.5 ring-offset-2 transition focus-within:border-neutral-900 focus-within:ring-2 focus-within:ring-neutral-900/10">
                            <Lock className="h-4 w-4 text-neutral-500" />
                            <Input
                              type={showConfirm ? "text" : "password"}
                              placeholder="••••••••"
                              className="h-auto border-0 p-0 shadow-none focus-visible:ring-0"
                              {...rhfRegister("confirmPassword")}
                            />
                            <button
                              type="button"
                              onClick={() => setShowConfirm((v) => !v)}
                              className="grid h-9 w-9 place-items-center rounded-xl text-neutral-600 hover:bg-neutral-50"
                              aria-label={showConfirm ? "Ocultar confirmación" : "Mostrar confirmación"}
                            >
                              {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </button>
                          </div>
                          <FieldError message={errors.confirmPassword?.message} />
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
                                const ok = await trigger(["password", "confirmPassword"] as any)
                                if (!ok) return
                              }}
                              className="group relative w-full overflow-hidden rounded-2xl bg-[#18405B] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:brightness-110 disabled:opacity-70"
                            >
                              <span className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.20),transparent_55%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                              <span className="relative inline-flex items-center justify-center gap-2">
                                {loading ? (
                                  <>
                                    <Spinner className="h-4 w-4" />
                                    Registrando...
                                  </>
                                ) : (
                                  <>
                                    Crear cuenta <ArrowRight className="h-4 w-4" />
                                  </>
                                )}
                              </span>
                            </Button>
                          </motion.div>
                        </div>

                        <p className="pt-1 text-center text-xs text-neutral-500">
                          Al registrarte aceptas nuestros{" "}
                          <span className="font-medium text-neutral-700">Términos</span> y{" "}
                          <span className="font-medium text-neutral-700">Privacidad</span>.
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <p className="pt-2 text-center text-sm text-neutral-600">
                    ¿Ya tienes cuenta?{" "}
                    <Link href="/login" className="text-[#18405B] font-medium hover:underline">
                      Inicia sesión
                    </Link>
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
