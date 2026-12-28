import { getStoredRates } from '../services/currencyService'
import { currencySymbols } from './constants/constants'
import { toDateOnly } from './dateFormat'

const MS_PER_DAY = 1000 * 60 * 60 * 24

export const convertPrice = (eurPrice) => {
  try {
    const currentCurrency = (
      localStorage.getItem('vantrip_currency') || 'eur'
    ).toLocaleLowerCase()

    const rates = getStoredRates()

    const rate = rates[currentCurrency]
    const symbol = currencySymbols[currentCurrency]
    const convertedPrice = (eurPrice * rate).toFixed(2)

    return { convertedPrice, symbol, formatted: `${convertedPrice} ${symbol}` }
  } catch (error) {
    console.error('Error in price conversion:', error)
    return {
      convertedPrice: eurPrice,
      symbol: '€',
      formatted: `${eurPrice} €`
    }
  }
}

export const calculateVanPricing = (van, checkInDate, checkOutDate) => {
  if (!van) return

  const hasActiveDates = Boolean(checkInDate && checkOutDate)

  let nights = 0
  if (hasActiveDates) {
    const start = new Date(checkInDate)
    const end = new Date(checkOutDate)
    const diffDays = Math.ceil((end - start) / MS_PER_DAY)
    nights = diffDays > 0 ? diffDays : 0
  }

  const matchedSeason =
    nights > 0 && Array.isArray(van.seasonalPricing)
      ? van.seasonalPricing.find(
          (season) =>
            toDateOnly(checkInDate) >= toDateOnly(season.startDate) &&
            toDateOnly(checkOutDate) <= toDateOnly(season.endDate)
        )
      : null

  const rawPricePerDay =
    matchedSeason?.seasonalPricePerDay ?? van.defaultPricePerDay

  const rawBasePrice = nights > 0 ? rawPricePerDay * nights : 0

  const hasWeeklyDiscount = nights >= 7 && (van.weeklyDiscount ?? 0) > 0
  const rawDiscountAmount = hasWeeklyDiscount
    ? (rawBasePrice * van.weeklyDiscount) / 100
    : 0

  const rawCleaningFee = nights > 0 ? (van.cleaningFee ?? 0) : 0

  const rawTotalPrice =
    nights > 0 ? rawBasePrice - rawDiscountAmount + rawCleaningFee : 0

  return {
    nights,
    hasSeasonalPricing: Boolean(matchedSeason),
    hasWeeklyDiscount,
    weeklyDiscountPercent: hasWeeklyDiscount ? van.weeklyDiscount : 0,
    pricePerDay: convertPrice(rawPricePerDay),
    basePrice: convertPrice(rawBasePrice),
    discountAmount: convertPrice(rawDiscountAmount),
    cleaningFee: convertPrice(rawCleaningFee),
    totalPrice: convertPrice(rawTotalPrice)
  }
}
