"use client"

import type React from "react"

import { motion } from "framer-motion"
import { AuthCarousel } from "@/features/auth/components/AuthCarousel"

interface AuthShellProps {
  children: React.ReactNode
}

export function AuthShell({ children }: AuthShellProps) {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 min-h-screen flex items-center">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="relative w-full overflow-hidden rounded-[32px] border border-neutral-200 bg-[#FFFEFA] shadow-[0_30px_90px_rgba(0,0,0,0.10)]"
      >
        {/* Soft premium background */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(24,64,91,0.10),transparent_55%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(215,86,23,0.10),transparent_55%)]" />
          <div className="absolute inset-0 opacity-[0.05] [background-image:linear-gradient(to_right,rgba(0,0,0,0.28)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.28)_1px,transparent_1px)] [background-size:52px_52px]" />
        </div>

        <div className="relative grid grid-cols-1 lg:grid-cols-2">
          {/* LEFT: Carousel */}
          <AuthCarousel />

          {/* RIGHT: Content */}
          <div className="relative flex items-center justify-center p-6 sm:p-10 lg:p-12">
            <div className="w-full max-w-md">
              <div className="rounded-[28px] border border-neutral-200 bg-white/75 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.12)] backdrop-blur-xl sm:p-8">
                {children}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
