import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Loader from './Loader'

describe('Loader', () => {
  it('should render without errors', () => {
    render(<Loader />)
    expect(screen.getByTestId('loader')).toBeInTheDocument()
  })

  it('should have the loader class on its root element', () => {
    render(<Loader />)
    const loaderElement = screen.getByTestId('loader')
    expect(loaderElement).toHaveClass(/loader/)
  })
})