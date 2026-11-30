import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import GlobalDataCard from './GlobalDataCard'

describe('GlobalDataCard', () => {
  it('should render the name, value and icon of the card', () => {
    const data = {
      icon: 'totalCases',
      name: 'TOTAL CASES',
      data: 1234567,
    }
    render(<GlobalDataCard data={data} />)

    expect(screen.getByText('TOTAL CASES')).toBeInTheDocument()
    expect(screen.getByText(/1.23M|1,234,567/)).toBeInTheDocument()
  })

  it('should render value 0 when data is 0', () => {
    const data = {
      icon: 'deaths',
      name: 'DEATHS',
      data: 0,
    }
    render(<GlobalDataCard data={data} />)
    expect(screen.getByText('DEATHS')).toBeInTheDocument()
    expect(screen.getByText(/0/)).toBeInTheDocument()
  })
})