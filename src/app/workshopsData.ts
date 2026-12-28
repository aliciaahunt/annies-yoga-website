import type { Workshop } from './scheduleData'

export const decemberWorkshop: Workshop = {
  kind: 'workshop',
  slug: 'december-yoga-day',
  activity: 'yoga',
  day: 'Wednesday',
  name: 'Yoga Workshop with Annie',
  eventDate: '2026-12-30',
  displayDate: 'Wednesday 30 December 2026',
  time: '10:00 am–4:00 pm',
  startMinutes: 10 * 60,
  level: 'Not specified',
  place: 'Strabane',
  duration: '5 hours of yoga',
  durationMinutes: 300,
  price: 45,
  description: 'Join Annie in Strabane for five hours of yoga, with an hour for lunch between sessions. Please bring a light lunch. Tea and coffee are provided.',
  sessions: [
    { label: 'Morning yoga', time: '10:00 am–1:00 pm' },
    { label: 'Lunch break', time: '1:00–2:00 pm' },
    { label: 'Afternoon yoga', time: '2:00–4:00 pm' },
  ],
}

export function isWorkshopOpen() {
  // Strabane is on GMT in December.
  return Date.now() <= Date.parse(`${decemberWorkshop.eventDate}T23:59:59.999Z`)
}

export function workshopDate(workshop: Workshop) {
  const [year, month, day] = workshop.eventDate.split('-').map(Number)
  return new Date(year, month - 1, day)
}
