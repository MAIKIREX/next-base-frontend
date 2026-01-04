export interface User {
  id: string
  email: string
  profile: Profile
  role: "admin" | "user" | "seller"
}

export interface Profile {
  name: string
  lastname: string
}

export interface AuthResponse {
  token: string
  user?: User
}

export interface ApiError {
  message: string
  status?: number
}
