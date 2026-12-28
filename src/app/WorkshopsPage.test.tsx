import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import WorkshopsPage from '@/app/WorkshopsPage'

vi.mock('@/components/TurnstileCheck', () => ({
  default: ({ onTokenChange }: { onTokenChange: (token: string) => void }) => (
    <button type="button" onClick={() => onTokenChange('verified-token')}>Complete spam check</button>
  ),
}))

describe('WorkshopsPage', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
    vi.setSystemTime(new Date(2026, 11, 23))
    vi.stubEnv('VITE_TURNSTILE_SITE_KEY', 'turnstile-site-key')
    vi.stubEnv('VITE_FORMS_ENDPOINT', 'https://forms.example.test/submit')
  })
  it('presents the confirmed workshop in a retreat-style card', () => {
    const { container } = render(<WorkshopsPage />, { wrapper: MemoryRouter })

    expect(screen.getByRole('heading', { name: 'Yoga workshops' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'A day to deepen your practice' })).toBeInTheDocument()
    expect(screen.getByText(/Workshops offer more time/)).toHaveTextContent('Workshops offer more time than a weekly class to explore poses in detail, ask questions and receive thoughtful, individual guidance.')
    expect(screen.getByRole('heading', { name: 'Upcoming workshops.' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Iyengar Yoga with Aisling Guirke' })).toBeInTheDocument()
    expect(screen.getByText('Saturday 24 October 2026')).toBeInTheDocument()
    const past = screen.getByRole('region', { name: 'Past Workshops' })
    expect(past).toHaveTextContent('Iyengar Yoga with Aisling Guirke')
    expect(within(past).queryByRole('button')).toBeNull()
    const upcoming = screen.getByRole('region', { name: 'Upcoming workshops.' })
    expect(upcoming).toHaveTextContent('Wednesday 30 December 2026')
    expect(upcoming).toHaveTextContent('Please bring your own lunch. Light refreshments will be provided.')
    expect(upcoming).toHaveTextContent('9:00 am–3:00 pm')
    expect(upcoming).toHaveTextContent('Morning yoga · 9:00 am–12:00 pm')
    expect(upcoming).toHaveTextContent('Lunch break · 12:00–1:00 pm')
    expect(upcoming).toHaveTextContent('Afternoon yoga · 1:00–3:00 pm')
    expect(upcoming).toHaveTextContent('£45 per person')
    const event = container.querySelector('script[type="application/ld+json"]')
    expect(event).toHaveTextContent('EventScheduled')
    expect(event).toHaveTextContent('2026-12-30T09:00:00Z')
    expect(event).toHaveTextContent('2026-12-30T15:00:00Z')
  })

  it('archives the December workshop after the event', () => {
    vi.setSystemTime(new Date(2026, 11, 31, 12))
    const { container } = render(<WorkshopsPage />, { wrapper: MemoryRouter })
    expect(screen.getByRole('region', { name: 'Past Workshops' })).toHaveTextContent('Yoga Workshop with Annie')
    expect(screen.queryByRole('button', { name: 'Request a place' })).toBeNull()
    expect(container.querySelector('script[type="application/ld+json"]')).toBeNull()
  })

  it('opens the shared workshop reservation flow', async () => {
    const user = userEvent.setup()
    render(<WorkshopsPage />, { wrapper: MemoryRouter })

    await user.click(screen.getByRole('button', { name: 'Request a place' }))

    const dialog = screen.getByRole('dialog', { name: 'Reserve Yoga Workshop with Annie' })
    expect(dialog).toHaveTextContent('Wednesday 30 December')
    expect(dialog).toHaveTextContent('9:00 am–3:00 pm')
    expect(dialog).toHaveTextContent('12:00–1:00 pm · Please bring your own lunch.')
    expect(dialog).toHaveTextContent('5 hours of yoga')
    expect(within(dialog).getByLabelText('Workshop pricing')).toHaveTextContent('£45 including light refreshments')
  })

  it('submits the booking as a workshop rather than an ordinary class', async () => {
    const user = userEvent.setup()
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      Response.json({ success: true, reference: 'ABC12345' }),
    )
    render(<WorkshopsPage />, { wrapper: MemoryRouter })

    await user.click(screen.getByRole('button', { name: 'Request a place' }))
    await user.type(screen.getByRole('textbox', { name: 'Name' }), 'Alex Murphy')
    await user.type(screen.getByRole('textbox', { name: 'Email' }), 'alex@example.com')
    await user.type(screen.getByRole('textbox', { name: 'Anything Annie should know?' }), 'Please reserve a place.')
    await user.click(screen.getByRole('button', { name: 'Complete spam check' }))
    await user.click(screen.getByRole('button', { name: 'Request reservation' }))

    await screen.findByText(/Reference ABC12345/)
    const requestBody = fetchMock.mock.calls[0][1]?.body as FormData
    expect(requestBody.get('event_kind')).toBe('workshop')
    expect(requestBody.get('class_time')).toBe('9:00 am–3:00 pm')
  })

  it('adds Workshops to the primary navigation', () => {
    render(<WorkshopsPage />, { wrapper: MemoryRouter })

    expect(screen.getByRole('link', { name: 'Workshops' })).toHaveAttribute('href', '/workshops')
  })
})
