"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "react-toastify"
import { useAuthStore } from "@/store/auth.store"
import { authService } from "../services/auth.service"
import type { LoginDto, CreateUserDto } from "../types"

export function useAuth() {
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const { setAuth } = useAuthStore()

  const login = async (data: LoginDto) => {
    setLoading(true)
    try {
      const response = await authService.login(data)
      setAuth(response.token, response.user)
      toast.success("Inicio de sesión exitoso")
      router.push("/dashboard")
    } catch (error: any) {
      const message =
        error.response?.status === 401
          ? "Credenciales inválidas"
          : error.response?.data?.message || "Error al iniciar sesión"
      toast.error(message)
    } finally {
      setLoading(false)
    }
  }

  const register = async (data: CreateUserDto) => {
    setLoading(true)
    try {
      await authService.register(data)
      toast.success("Registro exitoso. Por favor inicia sesión")
      router.push("/login")
    } catch (error: any) {
      const message =
        error.response?.status === 401 || error.response?.status === 403
          ? "El endpoint de registro requiere autorización. Por favor contacta al administrador."
          : error.response?.data?.message || "Error al registrarse"
      toast.error(message)
    } finally {
      setLoading(false)
    }
  }

  return { login, register, loading }
}
