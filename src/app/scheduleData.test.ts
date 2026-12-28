import { describe, expect, it, vi } from 'vitest'
import { classesForDate, isSchedulePaused } from '@/app/scheduleData'

describe('weekly schedule data', () => {
  it('returns each day in chronological order', () => {
    const monday = classesForDate(new Date(2026, 7, 17))

    expect(monday.map((item) => item.startMinutes)).toEqual([660, 1080, 1170])
  })

  it.each([new Date(2026, 11, 21), new Date(2026, 11, 26), new Date(2027, 0, 3, 23, 59)])(
    'removes all classes during the Christmas holiday on %s', (date) => {
    expect(isSchedulePaused(date)).toBe(true)
    expect(classesForDate(date)).toEqual([])
  })

  it('resumes Monday classes on 4 January 2027', () => {
    expect(classesForDate(new Date(2027, 0, 4))).toHaveLength(3)
  })

  it('keeps classes before the holiday', () => {
    expect(isSchedulePaused(new Date(2026, 11, 20))).toBe(false)
    expect(classesForDate(new Date(2026, 11, 19))).not.toHaveLength(0)
  })

  it('moves Tuesday restorative yoga to 4 pm', () => {
    expect(classesForDate(new Date(2026, 8, 15)).find((item) => item.name === 'Restorative Yoga'))
      .toMatchObject({ time: '4:00 pm', startMinutes: 960 })
  })

  it.each([new Date(2026, 8, 12), new Date(2026, 8, 19), new Date(2026, 10, 21)])(
    'removes the regular Saturday class on %s',
    (date) => expect(classesForDate(date)).toEqual([]),
  )

  it('offers only the December workshop during the holiday and closes past bookings', () => {
    vi.setSystemTime(new Date(2026, 11, 23))
    expect(classesForDate(new Date(2026, 9, 24))).toEqual([])
    expect(classesForDate(new Date(2026, 11, 30))).toEqual([
      expect.objectContaining({ kind: 'workshop', price: 45, durationMinutes: 300 }),
    ])
    vi.setSystemTime(new Date(2027, 0, 1))
    expect(classesForDate(new Date(2026, 11, 30))).toEqual([])
    vi.useRealTimers()
  })

  it('cancels the Pilates class on Friday 20 November', () => {
    expect(classesForDate(new Date(2026, 10, 20))).toEqual([])
  })
})
