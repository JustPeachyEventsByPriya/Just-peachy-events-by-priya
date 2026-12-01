import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import Gallery from './Gallery'
import { galleryItems } from '../../data/gallery'

describe('Gallery', () => {
  it('renders the gallery heading', () => {
    render(<Gallery />)

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /moments we've brought to life/i,
      }),
    ).toBeInTheDocument()
  })

  it('links to crawlable categories and renders the selected category', () => {
    render(<Gallery category="weddings" />)

    expect(screen.getByRole('heading', { level: 1, name: 'Weddings' })).toBeVisible()
    expect(screen.getByRole('link', { name: 'All work' })).toHaveAttribute('href', '/work/')
    expect(screen.getByRole('link', { name: 'Weddings' })).toHaveAttribute('href', '/work/weddings/')
    expect(screen.getAllByRole('img')).toHaveLength(
      galleryItems.filter(item => item.service === 'weddings').length,
    )
  })

  it('renders every gallery item', () => {
    render(<Gallery />)

    galleryItems.forEach((item) => {
      expect(
        screen.getByRole('img', { name: item.alt }),
      ).toBeInTheDocument()
    })
  })

  it('lazy loads gallery images', () => {
    render(<Gallery />)

    galleryItems.forEach((item) => {
      expect(
        screen.getByRole('img', { name: item.alt }),
      ).toHaveAttribute('loading', 'lazy')
    })
  })
})
