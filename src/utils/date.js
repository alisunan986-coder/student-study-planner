const MS_PER_DAY = 24 * 60 * 60 * 1000

export function startOfDay(date) {
  const d = new Date(date)
  d.setHours(0, 0, 0, 0)
  return d
}

export function isSameDay(a, b) {
  const da = startOfDay(a)
  const db = startOfDay(b)
  return da.getTime() === db.getTime()
}

// Expects "YYYY-MM-DD" (from <input type="date" />)
export function parseDateOnly(dateString) {
  if (!dateString) return null
  const [y, m, d] = dateString.split('-').map(Number)
  if (!y || !m || !d) return null
  return new Date(y, m - 1, d)
}

// How many days from "fromDate" until "toDate".
// - Future dates => 1, 2, 3...
// - Today => 0
// - Past dates => -1, -2...
export function daysUntil(toDate, fromDate = new Date()) {
  const a = startOfDay(fromDate).getTime()
  const b = startOfDay(toDate).getTime()
  return Math.round((b - a) / MS_PER_DAY)
}

export function formatLongDate(date) {
  return new Intl.DateTimeFormat(undefined, {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date)
}

export function formatShortDate(date) {
  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
  }).format(date)
}


