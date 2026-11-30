import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Legend from './Legend'

describe('Legend', () => {
  it('should render the legend title', () => {
    render(<Legend />)
    expect(screen.getByText('Cases')).toBeInTheDocument()
  })

  it('should display case ranges with their colors', () => {
    render(<Legend />)
    const colorBoxes = screen.getAllByTestId('color-box')
    expect(colorBoxes.length).toBeGreaterThan(0)
  })

  it('should display range values', () => {
    render(<Legend />)
    expect(screen.getByText('0')).toBeInTheDocument()
    expect(screen.getByText('100.000')).toBeInTheDocument()
    expect(screen.getByText('10.000.000')).toBeInTheDocument()
  })
})