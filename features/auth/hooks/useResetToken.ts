"use client"

import { useState, useEffect } from "react"
import { authService } from "../services/auth.service"

export function useResetToken(token: string | null) {
  const [isValid, setIsValid] = useState<boolean | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!token) {
      setIsValid(false)
      setLoading(false)
      return
    }

    const validateToken = async () => {
      setLoading(true)
      try {
        const valid = await authService.validateResetToken({ token })
        setIsValid(valid)
      } catch {
        setIsValid(false)
      } finally {
        setLoading(false)
      }
    }

    validateToken()
  }, [token])

  return { isValid, loading }
}
