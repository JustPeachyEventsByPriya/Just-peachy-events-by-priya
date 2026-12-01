import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import About from './About'

describe('About', () => {
  it('introduces the business and its service area in a named section', () => {
    render(<About />)

    const about = screen.getByRole('region', {
      name: /what started with a love for beautiful celebrations became just peachy/i,
    })

    expect(about).toHaveAttribute('id', 'about')
    expect(within(about).getByText(/based in courtice, ontario/i)).toHaveTextContent(
      /durham region and the gta/i,
    )
  })
})
