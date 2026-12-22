import { useTranslation } from 'react-i18next'
import { DefaultButton } from '../../../../components/ui/common/DefaultButton/DefaultButton'
import { formatDate } from '../../../../utils/dateFormat'

export const BookingCard = ({ booking, onCancel }) => {
  const { t, i18n } = useTranslation()
  const camper = typeof booking.camper === 'object' ? booking.camper : null

  return (
    <article>
      <h3>{camper?.title ?? 'Camper'}</h3>
      {camper?.location && <span>{camper.location}</span>}

      <p>
        {formatDate(booking.startDate, i18n.language)}
        {formatDate(booking.endDate, i18n.language)}
      </p>

      <p>
        <strong>{t('myBookings.bookingCard.total')}:</strong>{' '}
        {booking.totalPrice}
      </p>
      <p>
        <span>{t('myBookings.bookingCard.status.statusPrefix')}:</span>{' '}
        <span>
          {t(`myBookings.bookingCard.status.statusTypes.${booking.status}`)}
        </span>
      </p>

      {booking.status !== 'cancelled' && onCancel && (
        <DefaultButton type='button' onClick={() => onCancel(booking._id)}>
          {t('myBookings.bookingCard.cancelBtn')}
        </DefaultButton>
      )}
    </article>
  )
}
