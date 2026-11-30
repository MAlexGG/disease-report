import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { RouterProvider, createMemoryRouter } from 'react-router'
import { router } from './router/router'
import App from './App'

describe('App', () => {
  const testRouter = createMemoryRouter(router.routes, {
    initialEntries: ['/'],
  })

  it('should render the Hero with the main title', () => {
    render(
      <RouterProvider router={testRouter}>
        <App />
      </RouterProvider>
    )
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
    expect(screen.getByText('Global Disease Analytics')).toBeInTheDocument()
  })

  it('should render the features section', () => {
    render(
      <RouterProvider router={testRouter}>
        <App />
      </RouterProvider>
    )
    expect(screen.getByText('Precision in Analytics')).toBeInTheDocument()
  })

  it('should render the StartNow section', () => {
    render(
      <RouterProvider router={testRouter}>
        <App />
      </RouterProvider>
    )
    expect(screen.getByText('Start Analyzing Now')).toBeInTheDocument()
  })
})