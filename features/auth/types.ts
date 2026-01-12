import type { Profile, User } from "@/types/api.types"

export interface LoginDto {
  email: string
  password: string
}

export interface CreateUserDto {
  email: string
  password: string
  profile: Profile
  role?: User["role"]
}

export interface ForgotPasswordDto {
  email: string
}

export interface ValidateResetTokenDto {
  token: string
}

export interface ResetPasswordDto {
  token: string
  newPassword: string
}

