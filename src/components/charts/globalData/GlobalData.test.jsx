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
import GlobalData from './GlobalData'

beforeEach(() => {
  vi.restoreAllMocks()
  vi.clearAllMocks()
  vi.mocked(axios.get).mockReset()
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('GlobalData', () => {
  const mockResponse = {
    data: {
      cases: 123456789,
      deaths: 2345678,
      recovered: 100000000,
      active: 20000000,
      critical: 50000,
    },
  }

  it('should render the 5 global data cards after loading the API', async () => {
    vi.mocked(axios.get).mockResolvedValue(mockResponse)

    render(<GlobalData />)

    await waitFor(() => {
      expect(screen.getByText('TOTAL CASES')).toBeInTheDocument()
      expect(screen.getByText('DEATHS')).toBeInTheDocument()
      expect(screen.getByText('RECOVERED')).toBeInTheDocument()
      expect(screen.getByText('ACTIVE')).toBeInTheDocument()
      expect(screen.getByText('CRITICAL')).toBeInTheDocument()
    })
  })

  it('should display the values from the mocked response', async () => {
    vi.mocked(axios.get).mockResolvedValue(mockResponse)

    render(<GlobalData />)

    await waitFor(() => {
      expect(screen.getByText(/123\.46M|1,234,567/)).toBeInTheDocument()
    })
  })

  it('should call axios.get with /all on mount', async () => {
    vi.mocked(axios.get).mockResolvedValue(mockResponse)

    render(<GlobalData />)

    await waitFor(() => {
      expect(axios.get).toHaveBeenCalledWith('/all')
    })
  })
})