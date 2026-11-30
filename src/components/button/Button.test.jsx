import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import Button from './Button'

describe('Button', () => {
  it('should render children as button text', () => {
    render(<Button>Click here</Button>)
    expect(screen.getByRole('button', { name: 'Click here' })).toBeInTheDocument()
  })

  it('should call handleClick when clicked', () => {
    const handleClick = vi.fn()
    render(<Button handleClick={handleClick}>Click here</Button>)
    fireEvent.click(screen.getByRole('button'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('should apply fill style when fill prop is passed', () => {
    render(<Button fill>Filled button</Button>)
    const button = screen.getByRole('button', { name: 'Filled button' })
    expect(button).toHaveClass(/btFill/)
  })

  it('should apply outline style by default', () => {
    render(<Button>Normal button</Button>)
    const button = screen.getByRole('button', { name: 'Normal button' })
    expect(button).toHaveClass(/btOutline/)
  })
})