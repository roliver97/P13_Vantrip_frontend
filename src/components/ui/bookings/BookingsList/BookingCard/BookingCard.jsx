import { useTranslation } from 'react-i18next'
import * as S from './BookingCard.styles'
import { ItemsSlider } from '../../../common/ItemsSlider/ItemsSlider'
import { useOverlayContext } from '../../../../../hooks/useOverlayContext'
import { useState } from 'react'
import { formatDate } from '../../../../../utils/dateFormat'

const STATUS_OPTIONS = ['pending', 'confirmed', 'cancelled', 'rejected']

export const BookingCard = ({
  booking,
  onCancel,
  showManageStatus = false,
  onStatusChange
}) => {
  const { t, i18n } = useTranslation()
  const { openInputModal } = useOverlayContext()
  const [localStatus, setLocalStatus] = useState({
    status: booking.status,
    rejectionReason: booking.rejectionReason || ''
  })

  const statusHasChanges =
    localStatus.status !== booking.status ||
    localStatus.rejectionReason !== (booking.rejectionReason || '')

  const handleStatusSubmit = () => {
    if (localStatus.status === 'rejected') {
      openInputModal({
        title: t('pages.manager.bookings.rejectionModal.title'),
        label: t('pages.manager.bookings.rejectionModal.label'),
        placeholder: t('pages.manager.bookings.rejectionModal.placeholder'),
        initialValue: localStatus.rejectionReason,
        inputType: 'textarea',
        onModalSubmit: (payload) => {
          const reason = typeof payload === 'string' ? payload.trim() : ''
          const updatedStatus = {
            status: 'rejected',
            rejectionReason: reason
          }
          setLocalStatus(updatedStatus)
          onStatusChange?.(booking._id, updatedStatus)
        }
      })
      return
    }

    const updatedStatus = {
      status: localStatus.status,
      rejectionReason: ''
    }
    setLocalStatus(updatedStatus)
    onStatusChange?.(booking._id, updatedStatus)
  }

  const canUserCancel =
    !showManageStatus &&
    onCancel &&
    booking.status !== 'cancelled' &&
    booking.status !== 'rejected'

  const camper = booking.camper || {}

  const formattedStart = booking.startDate
    ? formatDate(booking.startDate, i18n.language)
    : ''
  const formattedEnd = booking.endDate
    ? formatDate(booking.endDate, i18n.language)
    : ''

  return (
    <S.BookingCard>
      <S.BookingImgWrapper>
        <ItemsSlider items={camper.images} />
      </S.BookingImgWrapper>
      <S.BookingContentWrapper>
        <S.BookingTitle>{camper.title || 'Camper'}</S.BookingTitle>
        <p>
          {t('pages.myBookings.bookingCard.owner')} -{' '}
          <span>
            {camper.owner?.firstName} {camper.owner?.lastName}
          </span>
        </p>
        {camper.location && <span>{camper.location}</span>}
        <p>
          {camper.brand} - {camper.modelName}
        </p>

        <p>
          {formattedStart} - {formattedEnd}
        </p>
        <p>{booking.totalPrice} €</p>

        {booking.status === 'rejected' && booking.rejectionReason && (
          <S.RejectionReasonText>
            {booking.rejectionReason}
          </S.RejectionReasonText>
        )}
      </S.BookingContentWrapper>

      {showManageStatus ? (
        <S.BookingStatusOptionsContainer>
          <S.BookerInfoWrapper>
            <h5>BOOKER INFO</h5>
            <S.BookerInfoField>
              <span>{booking.name}</span>
            </S.BookerInfoField>
            <S.BookerInfoField>
              <span>{booking.email}</span>
            </S.BookerInfoField>
            <S.BookerInfoField>
              <span>{booking.phone}</span>
            </S.BookerInfoField>
          </S.BookerInfoWrapper>
          <S.StatusOptionsWrapper>
            <S.StatusSelect
              value={localStatus.status}
              $status={localStatus.status}
              onChange={(e) =>
                setLocalStatus((prev) => ({
                  ...prev,
                  status: e.target.value
                }))
              }
            >
              {STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {t(`pages.manager.bookings.filters.${status}`)}
                </option>
              ))}
            </S.StatusSelect>
            {statusHasChanges && (
              <S.SubmitStatusButton
                type='button'
                disabled={!statusHasChanges}
                onClick={handleStatusSubmit}
              >
                {t('pages.manager.bookings.list.submitBtn')}
              </S.SubmitStatusButton>
            )}
          </S.StatusOptionsWrapper>
        </S.BookingStatusOptionsContainer>
      ) : (
        <S.BookingStatusOptionsContainer>
          <S.StatusOptionsWrapper>
            <S.StatusSelect
              $status={booking.status}
              disabled={true}
              $disabled={true}
            >
              <option>
                {t(`pages.manager.bookings.filters.${booking.status}`)}
              </option>
            </S.StatusSelect>
            {canUserCancel && (
              <S.CancelButton
                type='button'
                onClick={() => onCancel(booking._id)}
                variant={'delete'}
              >
                {t('pages.myBookings.bookingCard.cancelBtn')}
              </S.CancelButton>
            )}
          </S.StatusOptionsWrapper>
        </S.BookingStatusOptionsContainer>
      )}
    </S.BookingCard>
  )
}
