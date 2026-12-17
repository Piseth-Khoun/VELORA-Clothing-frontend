import { describe, expect, it } from 'vitest'
import { checkoutSchema } from './schemas'
import { formatKhr, formatUsd } from './format'

describe('checkout workflow validation', () => {
  const validAddress = {
    full_name: 'Sophea Chan',
    phone: '012345678',
    address_line: '12 Street 240, BKK1',
    city: 'Phnom Penh',
    payment_method: 'cod' as const,
  }

  it('accepts a Cambodian delivery address and cash-on-delivery order', () => {
    expect(checkoutSchema.safeParse(validAddress).success).toBe(true)
    expect(checkoutSchema.safeParse({ ...validAddress, phone: '+85512345678' }).success).toBe(true)
  })

  it('rejects invalid local phone numbers before checkout is submitted', () => {
    expect(checkoutSchema.safeParse({ ...validAddress, phone: '+15551234567' }).success).toBe(false)
  })
})

describe('dual currency display', () => {
  it('formats the USD price and the configured KHR estimate', () => {
    expect(formatUsd(32)).toBe('$32.00')
    expect(formatKhr(1)).toMatch(/4,100 ៛/)
  })
})
