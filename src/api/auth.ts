import api from './axios'
import type { LoginResponse } from '../types'

export const login = (email: string, password: string) =>
  api.post<LoginResponse>('/auth/login', { email, password }).then(r => r.data)

export const register = (username: string, email: string, password: string) =>
  api.post('/auth/register', { username, email, password, confirmPassword: password }).then(r => r.data)
