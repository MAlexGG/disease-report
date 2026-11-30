import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import Modal from './Modal'

describe('Modal', () => {
  const selectedCountry = {
    flag: 'https://example.com/usa.png',
    iso3: 'USA',
    country: 'United States',
    population: 331000000,
    cases: 50000000,
    deaths: 1000000,
    recovered: 45000000,
    active: 4000000,
    critical: 50000,
  }

  it('should render country data when selectedCountry is provided', () => {
    const setOpen = vi.fn()
    render(
      <Modal open={true} setOpen={setOpen} selectedCountry={selectedCountry} />
    )

    expect(screen.getByText('United States')).toBeInTheDocument()
    expect(screen.getByText('331,000,000')).toBeInTheDocument()
    expect(screen.getByText('50,000,000')).toBeInTheDocument()
    expect(screen.getByText('1,000,000')).toBeInTheDocument()
    expect(screen.getByText('45,000,000')).toBeInTheDocument()
    expect(screen.getByText('4,000,000')).toBeInTheDocument()
    expect(screen.getByText('50,000')).toBeInTheDocument()
  })

  it('should call setOpen(false) when clicking the Close button', () => {
    const setOpen = vi.fn()
    render(
      <Modal open={true} setOpen={setOpen} selectedCountry={selectedCountry} />
    )

    const closeButton = screen.getByRole('button', { name: 'Close' })
    fireEvent.click(closeButton)
    expect(setOpen).toHaveBeenCalledWith(false)
  })

  it('should call setOpen(false) when clicking the modal background', () => {
    const setOpen = vi.fn()
    render(
      <Modal open={true} setOpen={setOpen} selectedCountry={selectedCountry} />
    )

    const modalBackground = screen.getByTestId('modal-background')
    fireEvent.click(modalBackground)
    expect(setOpen).toHaveBeenCalledWith(false)
  })
})