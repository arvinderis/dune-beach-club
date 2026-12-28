import { describe, expect, it } from 'vitest'
import { formatSlotTime } from '../../src/lib/format'

describe('formatSlotTime', () => {
  it('handles invalid slot dates without crashing', () => {
    expect(formatSlotTime('invalid-date')).toBe('Date unavailable')
    expect(formatSlotTime(new Date(NaN))).toBe('Date unavailable')
  })

  it('still formats valid dates in Brussels time', () => {
    expect(formatSlotTime('2026-10-10T13:00:00Z')).toBe('Saturday 10 October, 15:00')
  })
})
