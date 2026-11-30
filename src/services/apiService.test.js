import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

vi.mock('axios', () => ({
  __esModule: true,
  default: {
    defaults: { baseURL: 'https://disease.sh/v3/covid-19' },
    get: vi.fn(),
  },
}))

import axios from 'axios'
import { apiService } from './apiService'

beforeEach(() => {
  vi.restoreAllMocks()
  vi.clearAllMocks()
  vi.mocked(axios.get).mockReset()
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('apiService', () => {
  it('should exist and return the expected functions', () => {
    const api = apiService()
    expect(api).toHaveProperty('getAll')
    expect(api).toHaveProperty('getByCountry')
    expect(api).toHaveProperty('getHistorical')
    expect(api).toHaveProperty('getCountriesData')
  })

  it('getAll should call axios.get with /all', async () => {
    const mockResponse = { data: { cases: 100 } }
    vi.mocked(axios.get).mockResolvedValue(mockResponse)

    const api = apiService()
    const result = await api.getAll()

    expect(axios.get).toHaveBeenCalledWith('/all')
    expect(result).toEqual(mockResponse)
  })

  it('getByCountry should call axios.get with /countries?sort=cases', async () => {
    const mockResponse = { data: [{ country: 'USA' }] }
    vi.mocked(axios.get).mockResolvedValue(mockResponse)

    const api = apiService()
    const result = await api.getByCountry()

    expect(axios.get).toHaveBeenCalledWith('/countries?sort=cases')
    expect(result).toEqual(mockResponse)
  })

  it('getHistorical should call axios.get with /historical/all?lastdays=120', async () => {
    const mockResponse = { data: { cases: {} } }
    vi.mocked(axios.get).mockResolvedValue(mockResponse)

    const api = apiService()
    const result = await api.getHistorical()

    expect(axios.get).toHaveBeenCalledWith('/historical/all?lastdays=120')
    expect(result).toEqual(mockResponse)
  })

  it('getCountriesData should call axios.get with the full URL', async () => {
    const mockResponse = { data: [{ country: 'USA' }] }
    vi.mocked(axios.get).mockResolvedValue(mockResponse)

    const api = apiService()
    const result = await api.getCountriesData()

    expect(axios.get).toHaveBeenCalledWith(
      'https://disease.sh/v3/covid-19/countries'
    )
    expect(result).toEqual(mockResponse)
  })

  it('should handle network errors in getAll', async () => {
    vi.mocked(axios.get).mockRejectedValue(new Error('Network error'))

    const api = apiService()
    await expect(api.getAll()).rejects.toThrow('Network error')
  })
})