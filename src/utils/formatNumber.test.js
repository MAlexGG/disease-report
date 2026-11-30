import { describe, it, expect } from 'vitest'
import {
  formatNumber,
  formatThousands,
  getRecoveredPercentage,
} from './formatNumber'

describe('formatNumber', () => {
  it('should format large numbers in compact notation', () => {
    expect(formatNumber(1500)).toBe('1.5K')
    expect(formatNumber(1500000)).toBe('1.5M')
    expect(formatNumber(1500000000)).toBe('1.5B')
  })

  it('should return the number unchanged for small values', () => {
    expect(formatNumber(42)).toBe('42')
    expect(formatNumber(0)).toBe('0')
  })

  it('should handle numbers with decimals', () => {
    expect(formatNumber(1234.5678)).toBe('1.23K')
  })
})

describe('formatThousands', () => {
  it('should add thousand separators without decimals', () => {
    expect(formatThousands(1000)).toBe('1,000')
    expect(formatThousands(1000000)).toBe('1,000,000')
  })

  it('should return 0 for zero value', () => {
    expect(formatThousands(0)).toBe('0')
  })

  it('should handle small numbers without separator', () => {
    expect(formatThousands(42)).toBe('42')
  })
})

describe('getRecoveredPercentage', () => {
  it('should calculate the percentage correctly', () => {
    expect(getRecoveredPercentage(80, 100)).toBe(80)
    expect(getRecoveredPercentage(50, 200)).toBe(25)
  })

  it('should round to 1 decimal place', () => {
    expect(getRecoveredPercentage(33, 100)).toBe(33)
    expect(getRecoveredPercentage(1, 3)).toBeCloseTo(33.3, 1)
  })

  it('should return 0 when total is 0', () => {
    expect(getRecoveredPercentage(50, 0)).toBe(0)
  })

  it('should return 0 when total is undefined or null', () => {
    expect(getRecoveredPercentage(50, undefined)).toBe(0)
    expect(getRecoveredPercentage(50, null)).toBe(0)
  })

  it('should return 0 when recovered is 0', () => {
    expect(getRecoveredPercentage(0, 100)).toBe(0)
  })
})