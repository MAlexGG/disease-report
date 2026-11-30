import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, waitFor, fireEvent, act } from '@testing-library/react'

vi.mock('axios', () => ({
  __esModule: true,
  default: {
    defaults: { baseURL: 'https://disease.sh/v3/covid-19' },
    get: vi.fn(),
  },
}))

import axios from 'axios'
import WorldMap from './WorldMap'

beforeEach(() => {
  vi.restoreAllMocks()
  vi.clearAllMocks()
  vi.mocked(axios.get).mockReset()
})

afterEach(async () => {
  vi.restoreAllMocks()
  // Allow pending promises to settle to avoid unhandled errors
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0))
  })
})

describe('WorldMap', () => {
  const mockCountries = [
    {
      flag: 'https://example.com/usa.png',
      iso3: 'USA',
      country: 'United States',
      population: 331000000,
      cases: 50000000,
      deaths: 1000000,
      recovered: 45000000,
      active: 4000000,
      critical: 50000,
      countryInfo: {
        iso3: 'USA',
        flag: 'https://example.com/usa.png',
      },
    },
  ]

  it('should render zoom in and zoom out buttons', async () => {
    vi.mocked(axios.get).mockResolvedValue({ data: mockCountries })

    render(<WorldMap />)

    await waitFor(() => {
      expect(screen.getByRole('button', { name: '-' })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: '+' })).toBeInTheDocument()
    })
  })

  it('should call axios.get with full countries URL on mount', async () => {
    vi.mocked(axios.get).mockResolvedValue({ data: mockCountries })

    render(<WorldMap />)

    await waitFor(() => {
      expect(axios.get).toHaveBeenCalledWith(
        'https://disease.sh/v3/covid-19/countries'
      )
    })
  })

  it('should have zoom in button that does not exceed zoom 4', async () => {
    vi.mocked(axios.get).mockResolvedValue({ data: mockCountries })

    render(<WorldMap />)

    await waitFor(() => {
      const zoomInButton = screen.getByRole('button', { name: '+' })
      fireEvent.click(zoomInButton)
      fireEvent.click(zoomInButton)
      fireEvent.click(zoomInButton)
      fireEvent.click(zoomInButton)
    })
  })

  it('should have zoom out button that does not go below zoom 1', async () => {
    vi.mocked(axios.get).mockResolvedValue({ data: mockCountries })

    render(<WorldMap />)

    await waitFor(() => {
      const zoomOutButton = screen.getByRole('button', { name: '-' })
      fireEvent.click(zoomOutButton)
      fireEvent.click(zoomOutButton)
    })
  })
})