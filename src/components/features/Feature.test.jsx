import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Feature from './Feature'

describe('Feature', () => {
  it('should render icon, title and paragraph from data object', () => {
    const data = {
      icon: 'check',
      title: 'Data Accuracy',
      paragraph: 'Cross-referenced with WHO, CDC, and Johns Hopkins datasets.',
    }
    render(<Feature data={data} />)

    expect(screen.getByAltText('check icon')).toBeInTheDocument()
    expect(screen.getByText('Data Accuracy')).toBeInTheDocument()
    expect(
      screen.getByText('Cross-referenced with WHO, CDC, and Johns Hopkins datasets.')
    ).toBeInTheDocument()
  })

  it('should render the icon image with the correct path', () => {
    const data = {
      icon: 'time',
      title: 'Real-time Updates',
      paragraph: 'Our global API nodes ingest data every 10 minutes.',
    }
    render(<Feature data={data} />)
    expect(screen.getByAltText('time icon')).toHaveAttribute(
      'src',
      'src/assets/icons/time.png'
    )
  })
})