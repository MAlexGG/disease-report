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
import GlobalEvolution from './GlobalEvolution'

beforeEach(() => {
  vi.restoreAllMocks()
  vi.clearAllMocks()
  vi.mocked(axios.get).mockReset()
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('GlobalEvolution', () => {
  const mockHistorical = {
    data: {
      cases: { '2024-01-01': 100000, '2024-01-02': 105000 },
      deaths: { '2024-01-01': 2000, '2024-01-02': 2100 },
      recovered: { '2024-01-01': 80000, '2024-01-02': 85000 },
    },
  }

  it('should render the evolution chart after loading historical data', async () => {
    vi.mocked(axios.get).mockResolvedValue(mockHistorical)

    render(<GlobalEvolution />)

    await waitFor(() => {
      expect(screen.getByText('180-Day Timeline')).toBeInTheDocument()
    })
  })

  it('should call axios.get with /historical/all?lastdays=120 on mount', async () => {
    vi.mocked(axios.get).mockResolvedValue(mockHistorical)

    render(<GlobalEvolution />)

    await waitFor(() => {
      expect(axios.get).toHaveBeenCalledWith('/historical/all?lastdays=120')
    })
  })
})