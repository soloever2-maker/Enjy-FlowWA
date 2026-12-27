// Use the studio's calendar (Cairo), including the whole of January 6.
const studioCalendar = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Africa/Cairo',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
})

export function getWinterSeason(date = new Date()): number | null {
  const parts = studioCalendar.formatToParts(date)
  const get = (type: 'year' | 'month' | 'day') =>
    Number(parts.find((part) => part.type === type)?.value)
  const year = get('year')
  const month = get('month')
  const day = get('day')

  if (month === 12) return year
  if (month === 1 && day <= 6) return year - 1
  return null
}
