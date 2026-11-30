import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Layout from './Layout'
import { RouterProvider, createMemoryRouter } from 'react-router'
import { router } from '../router/router'

describe('Layout', () => {
  it('should render Header, Outlet and Footer within a Router', () => {
    const testRouter = createMemoryRouter(router.routes, {
      initialEntries: ['/'],
    })

    render(
      <RouterProvider router={testRouter}>
        <Layout />
      </RouterProvider>
    )

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('should render the active route content through Outlet', () => {
    const testRouter = createMemoryRouter(router.routes, {
      initialEntries: ['/'],
    })

    render(
      <RouterProvider router={testRouter}>
        <Layout />
      </RouterProvider>
    )

    expect(
      screen.getByRole('heading', { level: 1, name: 'Global Disease Analytics' })
    ).toBeInTheDocument()
  })
})