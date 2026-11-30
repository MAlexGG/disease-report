import { http, HttpResponse } from 'msw'

// Datos mock para el endpoint /all (datos globales)
export const globalDataMock = {
  updated: 1700000000000,
  cases: 123456789,
  todayCases: 5000,
  deaths: 2345678,
  todayDeaths: 100,
  recovered: 100000000,
  todayRecovered: 3000,
  active: 20000000,
  critical: 50000,
  casesPerOneMillion: 15000,
  deathsPerOneMillion: 300,
  tests: 500000000,
  testsPerOneMillion: 60000,
  population: 8000000000,
  affectedCountries: 195,
}

// Datos mock para el endpoint /countries?sort=cases (top países)
export const countriesMock = [
  {
    country: 'USA',
    countryInfo: { iso3: 'USA', flag: 'https://example.com/usa.png' },
    cases: 50000000,
    deaths: 1000000,
    recovered: 45000000,
    active: 4000000,
    critical: 50000,
    population: 331000000,
  },
  {
    country: 'India',
    countryInfo: { iso3: 'IND', flag: 'https://example.com/ind.png' },
    cases: 45000000,
    deaths: 800000,
    recovered: 40000000,
    active: 4200000,
    critical: 30000,
    population: 1400000000,
  },
  {
    country: 'Brazil',
    countryInfo: { iso3: 'BRA', flag: 'https://example.com/bra.png' },
    cases: 35000000,
    deaths: 700000,
    recovered: 30000000,
    active: 4300000,
    critical: 20000,
    population: 213000000,
  },
  {
    country: 'France',
    countryInfo: { iso3: 'FRA', flag: 'https://example.com/fra.png' },
    cases: 30000000,
    deaths: 150000,
    recovered: 28000000,
    active: 1850000,
    critical: 10000,
    population: 67000000,
  },
  {
    country: 'Germany',
    countryInfo: { iso3: 'DEU', flag: 'https://example.com/deu.png' },
    cases: 28000000,
    deaths: 140000,
    recovered: 26000000,
    active: 1860000,
    critical: 8000,
    population: 83000000,
  },
]

// Datos mock para el endpoint /historical/all?lastdays=120
export const historicalMock = {
  cases: {
    '2024-01-01': 100000,
    '2024-01-02': 105000,
    '2024-01-03': 110000,
  },
  deaths: {
    '2024-01-01': 2000,
    '2024-01-02': 2100,
    '2024-01-03': 2200,
  },
  recovered: {
    '2024-01-01': 80000,
    '2024-01-02': 85000,
    '2024-01-03': 90000,
  },
}

// Handlers de MSW para disease.sh
export const handlers = [
  http.get('https://disease.sh/v3/covid-19/all', () => {
    return HttpResponse.json(globalDataMock)
  }),
  http.get('https://disease.sh/v3/covid-19/countries', () => {
    return HttpResponse.json(countriesMock)
  }),
  http.get('https://disease.sh/v3/covid-19/countries?sort=cases', () => {
    return HttpResponse.json(countriesMock)
  }),
  http.get('https://disease.sh/v3/covid-19/historical/all?lastdays=120', () => {
    return HttpResponse.json(historicalMock)
  }),
]

