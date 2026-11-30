import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Features from './Features'

describe('Features', () => {
  it('should render the section title', () => {
    render(<Features />)
    expect(screen.getByText('Precision in Analytics')).toBeInTheDocument()
  })

  it('should render at least one feature card', () => {
    render(<Features />)
    const featureCards = screen.getAllByRole('heading', { level: 5 })
    expect(featureCards.length).toBeGreaterThan(0)
  })

  it('should render icon images in each feature', () => {
    render(<Features />)
    const icons = screen.getAllByRole('img')
    expect(icons.length).toBeGreaterThan(0)
  })
})