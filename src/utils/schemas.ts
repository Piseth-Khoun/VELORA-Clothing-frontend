import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
})
export const forgotPasswordSchema = z.object({ email: z.string().email('Enter a valid email address') })
export const profileSchema = z.object({
  full_name: z.string().trim().min(2, 'Enter your name'),
  phone: z.union([z.literal(''), z.string().regex(/^(\+855|0)[0-9]{8,9}$/, 'Use a Cambodian number, e.g. 012345678')]).optional(),
})

export const registerSchema = loginSchema.extend({
  full_name: z.string().trim().min(2, 'Enter your name'),
  phone: z.string().optional(),
})

export const checkoutSchema = z.object({
  full_name: z.string().trim().min(2, 'Enter your name'),
  phone: z.string().regex(/^(\+855|0)[0-9]{8,9}$/, 'Use a Cambodian number, e.g. 012345678'),
  address_line: z.string().trim().min(5, 'Enter your delivery address'),
  city: z.string().trim().min(2, 'Enter your city or province'),
  payment_method: z.enum(['cod', 'aba_payway', 'khqr']),
  coupon_code: z.string().trim().max(40).optional(),
})
