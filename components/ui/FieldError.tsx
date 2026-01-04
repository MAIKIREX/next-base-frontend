"use client"

import { motion, AnimatePresence } from "framer-motion"

interface FieldErrorProps {
  message?: string
}

export function FieldError({ message }: FieldErrorProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="text-xs font-medium text-destructive mt-1"
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  )
}
