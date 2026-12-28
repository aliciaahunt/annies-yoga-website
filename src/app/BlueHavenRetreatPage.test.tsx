import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { expect, it } from 'vitest'
import BlueHavenRetreatPage from '@/app/BlueHavenRetreatPage'

it('lists the Blue Haven weekend programme by day in time order', () => {
  render(<BlueHavenRetreatPage />, { wrapper: MemoryRouter })

  function programme(day: string) {
    const list = screen.getByRole('list', { name: day })
    return within(list).getAllByRole('listitem').map(item => item.textContent)
  }

  expect(programme('Friday 5 February')).toEqual([
    '6pm Arrival, tea and sandwiches',
    '7–9pm Yoga',
  ])
  expect(programme('Saturday 6 February')).toEqual([
    '7–9am Breakfast',
    '10am–1pm Yoga',
    '1–2pm Lunch',
    '2–4pm Free time',
    '4–6pm Restorative yoga',
    '7pm Dinner',
  ])
  expect(programme('Sunday 7 February')).toEqual([
    '7–9am Breakfast',
    '10am–1pm Yoga',
    '1pm Carvery dinner',
  ])
})

it('shows the per-person room rates, meals and booking terms together', () => {
  render(<BlueHavenRetreatPage />, { wrapper: MemoryRouter })

  const rooms = screen.getByRole('region', { name: 'Rooms & prices' })
  expect(rooms).toHaveTextContent('Shared room€395')
  expect(rooms).toHaveTextContent('Single room€480')
  expect(rooms).toHaveTextContent('Both room options include all meals throughout the weekend.')
  expect(rooms).toHaveTextContent('Prices per person for the retreat.')
  expect(rooms).toHaveTextContent('A non-refundable deposit of €100 is due when you book. The balance is due 24 hours before arrival.')
  expect(within(rooms).getByRole('button', { name: 'Book with Annie' })).toBeInTheDocument()
})
