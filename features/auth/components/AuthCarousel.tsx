"use client"

import { useState, useEffect, useMemo } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"

export function AuthCarousel() {
  const slides = useMemo(
    () => [
      {
        title: "Autenticación segura y moderna",
        desc: "Sistema de autenticación completo con las mejores prácticas de seguridad.",
        img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80",
      },
      {
        title: "Gestión de usuarios simplificada",
        desc: "Registro, login y recuperación de contraseña en una experiencia fluida.",
        img: "https://images.unsplash.com/photo-1526378722484-bd91ca387e72?auto=format&fit=crop&w=1600&q=80",
      },
      {
        title: "Diseño premium y profesional",
        desc: "Interfaz elegante con animaciones suaves que mejoran la experiencia del usuario.",
        img: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=1600&q=80",
      },
    ],
    [],
  )

  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveSlide((s) => (s + 1) % slides.length)
    }, 6500)
    return () => window.clearInterval(id)
  }, [slides.length])

  return (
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
            src={slides[activeSlide].img || "/placeholder.svg"}
            alt={slides[activeSlide].title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/22 to-black/10" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.18),transparent_55%)]" />
        </motion.div>
      </AnimatePresence>

      {/* Logo */}
      <div className="absolute left-6 top-6 flex items-center gap-3">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/80 ring-1 ring-white/25 backdrop-blur">
          <div className="h-8 w-8 rounded-lg bg-[#18405B]" />
        </div>
      </div>

      {/* Copy */}
      <div className="absolute bottom-7 left-7 right-7 max-w-xl">
        <motion.h3
          key={`t-${activeSlide}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="text-3xl font-semibold tracking-tight text-white sm:text-4xl text-balance"
        >
          {slides[activeSlide].title}
        </motion.h3>

        <motion.p
          key={`d-${activeSlide}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.05 }}
          className="mt-2 max-w-md text-sm text-white/80 text-pretty"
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
  )
}
