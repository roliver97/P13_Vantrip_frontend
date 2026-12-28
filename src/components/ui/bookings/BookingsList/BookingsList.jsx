import { useTranslation } from 'react-i18next'
import * as S from './BookingsList.styles'
import { useMemo, useState } from 'react'
import { BookingCard } from './BookingCard/BookingCard'

export const BookingsList = ({
  bookings = [],
  title,
  showManageStatus = false,
  emptyMessage,
  onCancel,
  onStatusChange
}) => {
  const { t } = useTranslation()
  const [query, setQuery] = useState('')

  const filteredBookings = useMemo(() => {
    const formattedQuery = query.trim().toLowerCase()
    if (!formattedQuery) return bookings

    return bookings.filter((booking) => {
      const searchableText = [
        booking.camper?.title,
        booking.camper?.modelName,
        booking.camper?.location,
        booking.user?.firstName,
        booking.user?.lastName
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()

      return searchableText.includes(formattedQuery)
    })
  }, [bookings, query])

  const hasInitialBookings = bookings.length > 0
  const hasFilteredBookings = filteredBookings.length > 0
  const isListEmpty = !hasFilteredBookings || !hasInitialBookings

  return (
    <S.BookingsList>
      <S.BookingsHeader>
        <h4>{title}</h4>
      </S.BookingsHeader>
      <S.BookingsContent $isListEmpty={isListEmpty}>
        {hasInitialBookings ? (
          <>
            <S.InputField>
              <input
                type='search'
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t(
                  'pages.manager.bookings.list.searchInput.defaultPlaceholder'
                )}
                aria-label='Filter Bookings Input'
              />
            </S.InputField>

            {hasFilteredBookings ? (
              filteredBookings.map((booking) => (
                <BookingCard
                  key={booking?._id}
                  booking={booking}
                  onCancel={onCancel}
                  showManageStatus={showManageStatus}
                  onStatusChange={onStatusChange}
                />
              ))
            ) : (
              <p style={{ width: '100%', height: '100%', flex: 1 }}>
                {t(
                  'pages.manager.bookings.list.searchInput.defaultEmptyListMsg'
                )}
              </p>
            )}
          </>
        ) : (
          <p style={{ width: '100%' }}>
            {emptyMessage
              ? emptyMessage
              : t('pages.manager.bookings.list.emptyMessage')}
          </p>
        )}
      </S.BookingsContent>
    </S.BookingsList>
  )
}
