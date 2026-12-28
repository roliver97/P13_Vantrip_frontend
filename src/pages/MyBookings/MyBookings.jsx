import { useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { PageContainer } from '../../components/ui/common/PageContainer/PageContainer'
import { Spinner } from '../../components/ui/common/Spinner/Spinner'
import { ErrorModal } from '../../components/ui/common/ErrorModal/ErrorModal'
import { useFetch } from '../../hooks/useFetch'
import { useAuthContext } from '../../hooks/useAuthContext'
import { useOverlayContext } from '../../hooks/useOverlayContext'
import {
  cancelBooking,
  getMyBookings
} from '../../services/bookings/bookingsService'
import { BookingsList } from '../../components/ui/bookings/BookingsList/BookingsList'
import * as S from './MyBookings.styles'

export const MyBookings = () => {
  const { data, loading, error, executeFetch } = useFetch()
  const {
    loading: loadingCancelFetch,
    error: errorCancelFetch,
    executeFetch: executeCancelFetch
  } = useFetch(800, false)
  const { token } = useAuthContext()
  const { openConfirmationModal } = useOverlayContext()
  const { t } = useTranslation()

  useEffect(() => {
    executeFetch(() => getMyBookings(token))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  const handleCancelBooking = (id) => {
    openConfirmationModal({
      title: t('pages.myBookings.cancelModal.title'),
      label: t('pages.myBookings.cancelModal.label'),
      buttonVariant: 'cancel',
      submitLabel: t('pages.myBookings.cancelModal.submitLabel'),
      onConfirm: async () => {
        const result = await executeCancelFetch(() => cancelBooking(id, token))
        if (result) {
          await executeFetch(() => getMyBookings(token))
        }
      }
    })
  }

  const bookings = useMemo(() => data?.bookings ?? [], [data?.bookings])

  if (loading) return <Spinner message={t('pages.myBookings.spinnerMsg')} />

  if (loadingCancelFetch)
    return <Spinner message={t('pages.myBookings.cancelModal.spinnerMsg')} />

  return (
    <PageContainer>
      <S.PageContentContainer>
        {error && (
          <ErrorModal
            message={error}
            onRetry={() => executeFetch(() => getMyBookings(token))}
          />
        )}

        {errorCancelFetch && (
          <ErrorModal
            message={errorCancelFetch}
            onRetry={() => executeFetch(() => getMyBookings(token))}
          />
        )}

        <BookingsList
          bookings={bookings}
          title={t('pages.myBookings.title')}
          emptyMessage={t('pages.myBookings.emptyMsg')}
          onCancel={handleCancelBooking}
        />
      </S.PageContentContainer>
    </PageContainer>
  )
}
