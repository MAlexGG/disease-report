import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { RouterProvider, createMemoryRouter } from 'react-router'
import { router } from '../../router/router'
import Header from './Header'

describe('Header', () => {
  const testRouter = createMemoryRouter(router.routes, {
    initialEntries: ['/'],
  })

  it('should render the header with the logo', () => {
    render(
      <RouterProvider router={testRouter}>
        <Header />
      </RouterProvider>
    )
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getAllByAltText('logo').length).toBeGreaterThan(0)
  })

  it('should have navigation links', () => {
    render(
      <RouterProvider router={testRouter}>
        <Header />
      </RouterProvider>
    )
    const links = screen.getAllByRole('link')
    expect(links.length).toBeGreaterThan(0)
    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Dashboard' })).toBeInTheDocument()
  })
})