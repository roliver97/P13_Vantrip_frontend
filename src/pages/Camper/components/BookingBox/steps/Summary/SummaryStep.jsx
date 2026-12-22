import { useTranslation } from 'react-i18next'
import * as S from './SummaryStep.styles'
import * as StyledSteps from '../Steps.styles'
import { useNavigate } from 'react-router-dom'
import { useCamperContext } from '../../../../../../hooks/useCamperContext'
import { calculateVanPricing } from '../../../../../../utils/priceCalculations'
import { useFetch } from '../../../../../../hooks/useFetch'
import { createBooking } from '../../../../../../services/bookings/bookingsService'
import { ErrorModal } from '../../../../../../components/ui/common/ErrorModal/ErrorModal'
import { Spinner } from '../../../../../../components/ui/common/Spinner/Spinner'
import { DefaultButton } from '../../../../../../components/ui/common/DefaultButton/DefaultButton'
import { formatDate } from '../../../../../../utils/dateFormat'
import { useEffect } from 'react'
import { useAuthContext } from '../../../../../../hooks/useAuthContext'

export const SummaryStep = () => {
  const { t, i18n } = useTranslation()
  const { bookingData, camper, resetBookingData, setIsBookingCompleted } =
    useCamperContext()
  const { token } = useAuthContext()
  const navigate = useNavigate()
  const { data, loading, error, executeFetch, simulateFetch } = useFetch(800)

  const createdBooking = data?.newBooking ?? data

  useEffect(() => {
    return simulateFetch(800)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (createdBooking) {
      setIsBookingCompleted(true)
    }
  }, [createdBooking, setIsBookingCompleted])

  if (loading || !camper)
    return (
      <StyledSteps.BaseStepContainer>
        <Spinner message={t('bookingBox.summaryStep.spinnerMsg')} />
      </StyledSteps.BaseStepContainer>
    )

  const {
    nights,
    basePrice,
    weeklyDiscountPercent,
    hasWeeklyDiscount,
    discountAmount,
    cleaningFee,
    totalPrice
  } = calculateVanPricing(camper, bookingData.startDate, bookingData.endDate)

  const handleConfirmBooking = async () => {
    if (!camper || loading) return

    const payload = {
      camperId: camper._id,
      name: bookingData.details?.name,
      email: bookingData.details?.email,
      phone: bookingData.details?.phone,
      startDate: bookingData.startDate,
      endDate: bookingData.endDate
    }

    await executeFetch(() => createBooking(payload, token))
  }

  const formattedStartDate = formatDate(bookingData.startDate, i18n.language)
  const formattedEndDate = formatDate(bookingData.endDate, i18n.language)

  if (error)
    return (
      <StyledSteps.BaseStepContainer>
        <ErrorModal
          message={`ERROR - ${error || 'Error on fetch'}`}
          onRetry={resetBookingData}
        />
      </StyledSteps.BaseStepContainer>
    )

  if (createdBooking) {
    return (
      <StyledSteps.BaseStepContainer>
        <S.SuccessContainer>
          <p>{t('bookingBox.summaryStep.success')}</p>

          <span>
            ID: <strong>{createdBooking._id}</strong>
          </span>

          <S.NoteSpan>{t('bookingBox.summaryStep.successSpan')}</S.NoteSpan>
          <S.NoteSpan>{t('bookingBox.summaryStep.detailsSpan')}</S.NoteSpan>
          <S.BackHomeBtn
            type='button'
            disabled={loading}
            onClick={() => {
              navigate('/')
            }}
          >
            {t('returnHomeBtn')}
          </S.BackHomeBtn>
        </S.SuccessContainer>
      </StyledSteps.BaseStepContainer>
    )
  }

  return (
    <StyledSteps.BaseStepContainer>
      <p>{t('bookingBox.summaryStep.intro')}</p>
      <S.SummaryWrapper>
        <div>
          <S.CamperTitle>{camper?.title}</S.CamperTitle>
          <span>{camper?.location}</span>
        </div>
        <div>
          <p>
            {formattedStartDate} → {formattedEndDate} ({nights}{' '}
            {t('bookingBox.summaryStep.nightsSufix')})
          </p>
        </div>
        <S.DetailsField>
          <p>
            <span>{t('bookingBox.summaryStep.detailsLabels.name')}</span>
            {bookingData.details?.name}
          </p>
          <p>
            <span>{t('bookingBox.summaryStep.detailsLabels.email')}</span>
            {bookingData.details?.email}{' '}
          </p>
          <p>
            <span>{t('bookingBox.summaryStep.detailsLabels.phone')}</span>
            {bookingData.details?.phone}
          </p>
        </S.DetailsField>
        <S.PricesField>
          <p>
            <span>{t('bookingBox.summaryStep.pricesLabels.basePrice')}</span>

            {basePrice.formatted}
          </p>
          <p>
            <span>{t('bookingBox.summaryStep.pricesLabels.cleaningFee')}</span>
            {cleaningFee.formatted}
          </p>

          {hasWeeklyDiscount && (
            <p>
              <span>
                {t('bookingBox.summaryStep.pricesLabels.weeklyDiscountAmount')}
              </span>
              - {discountAmount.formatted} ({weeklyDiscountPercent}%)
            </p>
          )}
          <p>
            <strong>
              {t('bookingBox.summaryStep.pricesLabels.totalPrice')}
            </strong>{' '}
            {totalPrice.formatted ?? totalPrice}
          </p>
        </S.PricesField>
      </S.SummaryWrapper>

      <DefaultButton
        type='button'
        disabled={loading}
        onClick={handleConfirmBooking}
      >
        {t('bookingBox.summaryStep.confirmBtn')}
      </DefaultButton>
    </StyledSteps.BaseStepContainer>
  )
}
