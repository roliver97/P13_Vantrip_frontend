export const formatDate = (rawDateValue, locale = 'en', options = {}) => {
  if (!rawDateValue) return ''

  const parsedDate =
    rawDateValue instanceof Date ? rawDateValue : new Date(rawDateValue)

  if (Number.isNaN(parsedDate.getTime())) {
    return String(rawDateValue)
  }

  const defaultOptions = {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    ...options
  }

  return new Intl.DateTimeFormat(locale, defaultOptions).format(parsedDate)
}

export const getDisabledDatesFromRanges = (ranges = []) => {
  const disabledDates = []

  for (const range of ranges) {
    if (range?.startDate && range?.endDate) {
      const current = new Date(range.startDate)
      current.setHours(0, 0, 0, 0)

      const end = new Date(range.endDate)
      end.setHours(0, 0, 0, 0)

      while (current <= end) {
        disabledDates.push(new Date(current))
        current.setDate(current.getDate() + 1)
      }
    }
  }

  return disabledDates
}

export const toDateOnly = (value) =>
  typeof value === 'string'
    ? value.slice(0, 10)
    : value.toLocaleDateString('sv-SE') // YYYY-MM-DD
