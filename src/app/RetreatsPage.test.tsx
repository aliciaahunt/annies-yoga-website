import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeAll, describe, expect, it, vi } from 'vitest'
import RetreatsPage from '@/app/RetreatsPage'

vi.mock('@/components/TurnstileCheck', () => ({
  default: () => <div aria-label="Spam check" />,
}))

beforeAll(() => {
  HTMLDialogElement.prototype.showModal = vi.fn(function openDialog(this: HTMLDialogElement) {
    this.setAttribute('open', '')
  })
})

describe('retreats page ending', () => {
  it('ends with the footer instead of repeating retreat contact details', () => {
    render(<RetreatsPage />, { wrapper: MemoryRouter })

    expect(screen.queryByRole('heading', { name: /Come away/i })).not.toBeInTheDocument()
    expect(screen.queryByText('A small glimpse into the practice, places and people that shape each retreat.')).not.toBeInTheDocument()
  })
})

describe('upcoming retreats', () => {
  it('offers bookings for the February Blue Haven weekend retreat', async () => {
    render(<RetreatsPage />, { wrapper: MemoryRouter })

    expect(screen.getByRole('heading', { name: 'The Blue Haven' })).toBeInTheDocument()
    expect(screen.getByText('5–7 February 2027')).toHaveAttribute('datetime', '2027-02-05/2027-02-07')
    const card = within(screen.getByRole('article', { name: 'The Blue Haven' }))
    expect(card.getByText('€395 per person sharing or €480 for a single room')).toBeInTheDocument()
    expect(card.getByText('All meals included')).toBeInTheDocument()
    expect(card.getByText('Bookings open')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'View photos from The Blue Haven' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'A sweeping view over the beach and Donegal Bay near The Blue Haven' })).toHaveAttribute(
      'src',
      expect.stringContaining('/images/retreats/upcoming/blue-haven/donegal-bay-view.png'),
    )
    expect(screen.getByText('View 5 photos')).toBeInTheDocument()
    await userEvent.setup().click(card.getByRole('button', { name: 'Book with Annie' }))
    expect(screen.getByRole('dialog', { name: 'Enquire about The Blue Haven weekend retreat, 5–7 February 2027' })).toBeInTheDocument()
  })

  it('opens the November Blue Haven retreat in the past retreat gallery', async () => {
    const user = userEvent.setup()
    render(<RetreatsPage />, { wrapper: MemoryRouter })

    const journal = screen.getByRole('button', { name: /November at The Blue Haven/ })
    expect(journal).toHaveTextContent('20–22 November 2026')
    await user.click(journal)
    const viewer = screen.getByRole('dialog', { name: 'November at The Blue Haven photo journal' })
    expect(viewer).toHaveTextContent('Kilcar, Co. Donegal')
    expect(viewer).toHaveTextContent('1 / 9')
    expect(within(viewer).getByRole('img')).toHaveAttribute('src', within(journal).getByRole('img').getAttribute('src'))
    const next = within(viewer).getByRole('button', { name: 'Next photograph' })
    for (const file of ['coastal-yoga-group', 'supported-shoulder-stand', 'shared-meal', 'donegal-cliffs']) {
      expect(within(viewer).getByRole('img')).toHaveAttribute('src', `/images/retreats/blue-haven-november-2026/${file}.jpg`)
      await user.click(next)
    }
    expect(within(viewer).getByRole('img')).toHaveAttribute('src', expect.stringContaining('donegal-bay-view.png'))
  })

  it('shows the high-resolution sea-view dining room photograph in the Blue Haven gallery', async () => {
    const user = userEvent.setup()
    render(<RetreatsPage />, { wrapper: MemoryRouter })

    await user.click(screen.getByRole('button', { name: 'View photos from The Blue Haven' }))
    await user.click(screen.getByRole('button', { name: 'View photograph 5' }))

    expect(screen.getByRole('img', { name: 'The sea-view dining room at The Blue Haven' })).toHaveAttribute(
      'src',
      expect.stringContaining('/images/retreats/upcoming/blue-haven/sea-view-dining-room.png'),
    )
  })
})
