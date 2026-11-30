import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useResponsive } from './useResponsive'

const mockInnerWidth = (width) => {
  Object.defineProperty(window, 'innerWidth', {
    writable: true,
    configurable: true,
    value: width,
  })
}

const dispatchResize = () => {
  window.dispatchEvent(new Event('resize'))
}

beforeEach(() => {
  vi.restoreAllMocks()
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('useResponsive', () => {
  it('should return initial values based on window.innerWidth', () => {
    mockInnerWidth(500)
    const { result } = renderHook(() => useResponsive())

    expect(result.current.width).toBe(500)
    expect(result.current.isMobile).toBe(true)
    expect(result.current.isTablet).toBe(false)
    expect(result.current.isDesktop).toBe(false)
  })

  it('should detect tablet between 768 and 1023', () => {
    mockInnerWidth(768)
    const { result } = renderHook(() => useResponsive())
    expect(result.current.isTablet).toBe(true)
    expect(result.current.isMobile).toBe(false)

    mockInnerWidth(1023)
    const { result: result2 } = renderHook(() => useResponsive())
    expect(result2.current.isTablet).toBe(true)
  })

  it('should detect desktop from 1024', () => {
    mockInnerWidth(1024)
    const { result } = renderHook(() => useResponsive())
    expect(result.current.isDesktop).toBe(true)
    expect(result.current.isMobile).toBe(false)
    expect(result.current.isTablet).toBe(false)
  })

  it('should update values on resize', () => {
    mockInnerWidth(500)
    const { result } = renderHook(() => useResponsive())
    expect(result.current.isMobile).toBe(true)

    act(() => {
      mockInnerWidth(1200)
      dispatchResize()
    })

    expect(result.current.width).toBe(1200)
    expect(result.current.isMobile).toBe(false)
    expect(result.current.isDesktop).toBe(true)
  })

  it('should clean up the event listener on unmount', () => {
    const removeEventListenerSpy = vi.spyOn(window, 'removeEventListener')
    const { unmount } = renderHook(() => useResponsive())

    unmount()

    expect(removeEventListenerSpy).toHaveBeenCalledWith('resize', expect.any(Function))
  })
})