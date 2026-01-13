import { z } from 'zod'

export const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  name: z.string().min(1),
})

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
})

export const resetPasswordRequestSchema = z.object({
  email: z.string().email(),
})

export const resetPasswordConfirmSchema = z.object({
  token: z.string().min(1),
  password: z.string().min(8),
})

export const updateNameSchema = z.object({
  name: z.string().min(1),
})