import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { RouterProvider, createMemoryRouter } from 'react-router'
import { router } from './router'

describe('Router', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('should render App on the root route /', () => {
    const testRouter = createMemoryRouter(router.routes, {
      initialEntries: ['/'],
    })

    render(<RouterProvider router={testRouter} />)

    expect(screen.getByText('Global Disease Analytics')).toBeInTheDocument()
  })

  it('should render Dashboard on the /dashboard route', () => {
    const testRouter = createMemoryRouter(router.routes, {
      initialEntries: ['/dashboard'],
    })

    render(<RouterProvider router={testRouter} />)

    expect(screen.getByText(/Global Analytics Dashboard/i)).toBeInTheDocument()
  })

  it('should render NotFound on unknown routes', () => {
    const testRouter = createMemoryRouter(router.routes, {
      initialEntries: ['/ruta-inexistente'],
    })

    render(<RouterProvider router={testRouter} />)

    expect(screen.getByText('404')).toBeInTheDocument()
    expect(screen.getByText('Page Not Found')).toBeInTheDocument()
  })
})