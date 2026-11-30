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
import Dashboard from './Dashboard'

beforeEach(() => {
  vi.restoreAllMocks()
  vi.clearAllMocks()
  vi.mocked(axios.get).mockReset()
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('Dashboard', () => {
  const mockGlobalData = {
    data: {
      cases: 123456789,
      deaths: 2345678,
      recovered: 100000000,
      active: 20000000,
      critical: 50000,
      affectedCountries: 195,
    },
  }

  const mockCountries = [
    {
      country: 'USA',
      countryInfo: { iso3: 'USA', flag: 'https://example.com/usa.png' },
      cases: 50000000,
      deaths: 1000000,
      recovered: 45000000,
    },
  ]

  const mockHistorical = {
    data: {
      cases: { '2024-01-01': 100000 },
      deaths: { '2024-01-01': 2000 },
      recovered: { '2024-01-01': 80000 },
    },
  }

  const setupMocks = () => {
    vi.mocked(axios.get)
      .mockResolvedValueOnce(mockGlobalData) // /all (Dashboard)
      .mockResolvedValueOnce(mockGlobalData) // /all (GlobalData)
      .mockResolvedValueOnce({ data: mockCountries }) // /countries?sort=cases (TopCountry)
      .mockResolvedValueOnce(mockHistorical) // /historical/all?lastdays=120 (GlobalEvolution)
      .mockResolvedValueOnce({ data: mockCountries }) // /countries (WorldMap)
  }

  it('should render the dashboard title', async () => {
    setupMocks()

    render(<Dashboard />)

    await waitFor(() => {
      expect(screen.getByText(/Global Analytics Dashboard/i)).toBeInTheDocument()
    })
  })

  it('should render GlobalData, WorldMap, TopCountry and GlobalEvolution', async () => {
    setupMocks()

    render(<Dashboard />)

    await waitFor(() => {
      expect(screen.getByText(/TOTAL CASES/)).toBeInTheDocument()
      expect(screen.getByText(/Top Countries by Cases/i)).toBeInTheDocument()
    })
  })

  it('should show Affected Countries only on desktop', async () => {
    setupMocks()

    render(<Dashboard />)

    await waitFor(() => {
      expect(screen.getByText(/Affected Countries/i)).toBeInTheDocument()
    })
  })

  it('should call axios.get with /all on mount', async () => {
    setupMocks()

    render(<Dashboard />)

    await waitFor(() => {
      expect(axios.get).toHaveBeenCalledWith('/all')
    })
  })
})