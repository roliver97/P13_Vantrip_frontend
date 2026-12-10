import { BookingCalendar } from '../../ui/bookings/BookingCalendar/BookingCalendar'
import { useOverlayContext } from '../../../hooks/useOverlayContext'
import * as S from './CalendarModal.styles'

export const CalendarModal = () => {
  const { activeOverlay, overlayProps, closeOverlay } = useOverlayContext()

  const isOpen = activeOverlay === 'calendar'
  if (!isOpen) return null

  return (
    <S.CalendarModalLayout
      isOpen={isOpen}
      onClose={closeOverlay}
      zIndexOverlay={1000}
      autoHeight={true}
    >
      <BookingCalendar
        onClose={closeOverlay}
        variant={'modal'}
        {...overlayProps}
      />
    </S.CalendarModalLayout>
  )
}
