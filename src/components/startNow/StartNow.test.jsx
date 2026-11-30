import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { RouterProvider, createMemoryRouter } from 'react-router'
import { router } from '../../router/router'
import StartNow from './StartNow'

describe('StartNow', () => {
  const testRouter = createMemoryRouter(router.routes, {
    initialEntries: ['/'],
  })

  it('should render the start button', () => {
    render(
      <RouterProvider router={testRouter}>
        <StartNow />
      </RouterProvider>
    )
    expect(
      screen.getByRole('button', { name: 'Launch Dashboard' })
    ).toBeInTheDocument()
  })

  it('should render the documentation button', () => {
    render(
      <RouterProvider router={testRouter}>
        <StartNow />
      </RouterProvider>
    )
    expect(
      screen.getByRole('button', { name: 'View Documentation' })
    ).toBeInTheDocument()
  })

  it('should display platform metrics', () => {
    render(
      <RouterProvider router={testRouter}>
        <StartNow />
      </RouterProvider>
    )
    expect(screen.getByText('99.9%')).toBeInTheDocument()
    expect(screen.getByText('UPTIME')).toBeInTheDocument()
    expect(screen.getByText('2M+')).toBeInTheDocument()
    expect(screen.getByText('REQUEST/DAY')).toBeInTheDocument()
  })
})