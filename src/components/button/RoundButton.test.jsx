import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import RoundButton from './RoundButton'

describe('RoundButton', () => {
  it('should render the button content', () => {
    render(<RoundButton handleClick={vi.fn()}>+</RoundButton>)
    expect(screen.getByRole('button', { name: '+' })).toBeInTheDocument()
  })

  it('should call handleClick when clicked', () => {
    const handleClick = vi.fn()
    render(<RoundButton handleClick={handleClick}>-</RoundButton>)
    fireEvent.click(screen.getByRole('button', { name: '-' }))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })
})