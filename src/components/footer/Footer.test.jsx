import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Footer from './Footer'

describe('Footer', () => {
  it('should render the footer', () => {
    render(<Footer />)
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('should have resource category headings', () => {
    render(<Footer />)
    expect(screen.getByText('RESOURCES')).toBeInTheDocument()
    expect(screen.getByText('LEGAL')).toBeInTheDocument()
    expect(screen.getByText('SUPPORT')).toBeInTheDocument()
  })

  it('should have the API Documentation link', () => {
    render(<Footer />)
    expect(
      screen.getByRole('link', { name: 'API Documentation' })
    ).toBeInTheDocument()
  })
})