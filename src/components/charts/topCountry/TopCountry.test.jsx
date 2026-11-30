import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'

vi.mock('axios', () => ({
  __esModule: true,
  default: {
    defaults: { baseURL: 'https://disease.sh/v3/covid-19' },
    get: vi.fn(),
  },
}))

import axios from 'axios'
import TopCountry from './TopCountry'

beforeEach(() => {
  vi.restoreAllMocks()
  vi.clearAllMocks()
  vi.mocked(axios.get).mockReset()
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('TopCountry', () => {
  const mockCountries = [
    {
      country: 'USA',
      countryInfo: { iso3: 'USA', flag: 'https://example.com/usa.png' },
      cases: 50000000,
      deaths: 1000000,
      recovered: 45000000,
    },
    {
      country: 'India',
      countryInfo: { iso3: 'IND', flag: 'https://example.com/ind.png' },
      cases: 45000000,
      deaths: 800000,
      recovered: 40000000,
    },
  ]

  it('should render the top countries table after loading', async () => {
    vi.mocked(axios.get).mockResolvedValue({ data: mockCountries })

    render(<TopCountry />)

    await waitFor(() => {
      expect(screen.getByText(/Top Countries by Cases/i)).toBeInTheDocument()
    })
  })

  it('should display countries in table rows', async () => {
    vi.mocked(axios.get).mockResolvedValue({ data: mockCountries })

    render(<TopCountry />)

    await waitFor(() => {
      const countryNames = screen.getAllByText(/USA|India/)
      expect(countryNames.length).toBeGreaterThan(0)
    })
  })

  it('should display recovery rate in each row', async () => {
    vi.mocked(axios.get).mockResolvedValue({ data: mockCountries })

    render(<TopCountry />)

    await waitFor(() => {
      const recoveryRates = screen.getAllByText(/\d+%/)
      expect(recoveryRates.length).toBeGreaterThan(0)
    })
  })

  it('should call axios.get with /countries?sort=cases on mount', async () => {
    vi.mocked(axios.get).mockResolvedValue({ data: mockCountries })

    render(<TopCountry />)

    await waitFor(() => {
      expect(axios.get).toHaveBeenCalledWith('/countries?sort=cases')
    })
  })
})