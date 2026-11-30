import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { RouterProvider, createMemoryRouter } from 'react-router'
import { router } from '../../router/router'
import Hero from './Hero'

describe('Hero', () => {
  const testRouter = createMemoryRouter(router.routes, {
    initialEntries: ['/'],
  })

  it('should render the main hero title', () => {
    render(
      <RouterProvider router={testRouter}>
        <Hero />
      </RouterProvider>
    )
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
    expect(screen.getByText('Global Disease Analytics')).toBeInTheDocument()
  })

  it('should show an application description', () => {
    render(
      <RouterProvider router={testRouter}>
        <Hero />
      </RouterProvider>
    )
    expect(
      screen.getByText(
        /Comprehensive epidemiological intelligence sourced directly from disease\.sh/
      )
    ).toBeInTheDocument()
  })

  it('should show call-to-action buttons', () => {
    render(
      <RouterProvider router={testRouter}>
        <Hero />
      </RouterProvider>
    )
    expect(screen.getByRole('button', { name: 'Get Started' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'View Demo' })).toBeInTheDocument()
  })
})