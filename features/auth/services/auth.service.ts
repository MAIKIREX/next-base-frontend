import api from "@/lib/api"
import { API_ROUTES } from "@/lib/constants"
import type { AuthResponse, User } from "@/types/api.types"
import type { LoginDto, CreateUserDto, ForgotPasswordDto, ValidateResetTokenDto, ResetPasswordDto } from "../types"

export const authService = {
  async login(data: LoginDto): Promise<AuthResponse> {
    const response = await api.post(API_ROUTES.AUTH.LOGIN, data)
    if (typeof response.data === "string") {
      return { token: response.data }
    }

    const payload = response.data as Partial<AuthResponse> & { access_token?: string }
    if (typeof payload.token === "string") {
      return { token: payload.token, user: payload.user }
    }
    if (typeof payload.access_token === "string") {
      return { token: payload.access_token, user: payload.user }
    }

    throw new Error("Respuesta de login inválida: no se recibió token")
  },

  async register(data: CreateUserDto): Promise<User> {
    const response = await api.post(API_ROUTES.USERS.BASE, data)
    return response.data
  },

  async forgotPassword(data: ForgotPasswordDto): Promise<void> {
    await api.post(API_ROUTES.AUTH.FORGOT_PASSWORD, data)
  },

  async validateResetToken(data: ValidateResetTokenDto): Promise<boolean> {
    try {
      await api.post(API_ROUTES.AUTH.VALIDATE_TOKEN, data)
      return true
    } catch {
      return false
    }
  },

  async resetPassword(data: ResetPasswordDto): Promise<void> {
    await api.post(API_ROUTES.AUTH.RESET_PASSWORD, data)
  },
}
