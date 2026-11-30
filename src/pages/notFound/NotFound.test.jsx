import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import NotFound from './NotFound'
import { RouterProvider, createMemoryRouter } from 'react-router'
import { router } from '../../router/router'

describe('NotFound', () => {
  it('should display page not found message within a Router', () => {
    const testRouter = createMemoryRouter(router.routes, {
      initialEntries: ['/ruta-inexistente'],
    })

    render(
      <RouterProvider router={testRouter}>
        <NotFound />
      </RouterProvider>
    )

    expect(screen.getByText('404')).toBeInTheDocument()
    expect(screen.getByText('Page Not Found')).toBeInTheDocument()
  })

  it('should have a link to return to the homepage', () => {
    const testRouter = createMemoryRouter(router.routes, {
      initialEntries: ['/ruta-inexistente'],
    })

    render(
      <RouterProvider router={testRouter}>
        <NotFound />
      </RouterProvider>
    )

    const link = screen.getByRole('link', { name: 'Return to homepage' })
    expect(link).toBeInTheDocument()
  })
})