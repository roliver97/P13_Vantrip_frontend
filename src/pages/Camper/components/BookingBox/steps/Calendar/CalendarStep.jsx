import { RangeCalendar } from '../../../../../../components/ui/common/RangeCalendar/RangeCalendar'
import * as StyledSteps from '../Steps.styles'
import { useEffect, useState } from 'react'
import { DefaultButton } from '../../../../../../components/ui/common/DefaultButton/DefaultButton'
import { useTranslation } from 'react-i18next'
import { useCamperContext } from '../../../../../../hooks/useCamperContext'
import { useFetch } from '../../../../../../hooks/useFetch'
import { getCamperUnavailableDates } from '../../../../../../services/bookings/bookingsService'
import { ErrorModal } from '../../../../../../components/ui/common/ErrorModal/ErrorModal'
import { getDisabledDatesFromRanges } from '../../../../../../utils/dateFormat'
import { Spinner } from '../../../../../../components/ui/common/Spinner/Spinner'

export const CalendarStep = ({ onNext }) => {
  const { t } = useTranslation()
  const {
    bookingData,
    updateBookingData,
    maxStepReached,
    camper,
    isOwnCamper
  } = useCamperContext()
  const { data, error, loading, executeFetch } = useFetch(800)

  useEffect(() => {
    if (!camper?._id) return
    executeFetch(() => getCamperUnavailableDates(camper))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [camper?._id])

  const [bookingDates, setBookingDates] = useState({
    startDate: bookingData.startDate ? new Date(bookingData.startDate) : null,
    endDate: bookingData.endDate ? new Date(bookingData.endDate) : null
  })

  const handleDateConfirm = (startDate, endDate) => {
    setBookingDates({ startDate, endDate })
    updateBookingData({ startDate, endDate })
  }

  const handleUpdateData = () => {
    if (!isValidRange) return
    updateBookingData(bookingDates)
    onNext()
  }

  const isValidRange =
    bookingDates.startDate &&
    bookingDates.endDate &&
    bookingDates.startDate.getTime() !== bookingDates.endDate.getTime()

  const isSameRange =
    bookingDates.startDate?.getTime() ===
      (bookingData.startDate
        ? new Date(bookingData.startDate).getTime()
        : null) &&
    bookingDates.endDate?.getTime() ===
      (bookingData.endDate ? new Date(bookingData.endDate).getTime() : null)

  const unavailableDates = data?.unavailableDates ?? data ?? []
  const disabledDates = getDisabledDatesFromRanges(unavailableDates)

  if (error) {
    return (
      <ErrorModal
        message={error}
        onRetry={() => executeFetch(() => getCamperUnavailableDates(camper))}
      />
    )
  }

  if (loading)
    return (
      <StyledSteps.BaseStepContainer>
        <Spinner />
      </StyledSteps.BaseStepContainer>
    )

  return (
    <StyledSteps.BaseStepContainer>
      <RangeCalendar
        title={t('bookingBox.calendarStep.title')}
        onConfirm={handleDateConfirm}
        initialDates={bookingDates}
        disabledDates={disabledDates}
        isDisabled={isOwnCamper}
      ></RangeCalendar>

      <DefaultButton
        type='button'
        onClick={handleUpdateData}
        disabled={!isValidRange}
      >
        {isOwnCamper
          ? t('bookingBox.calendarStep.ownCamperErrorBtn')
          : !isValidRange
            ? t('bookingBox.calendarStep.chooseBtn')
            : maxStepReached === 1
              ? t('bookingBox.calendarStep.applyBtn')
              : isSameRange
                ? t('bookingBox.calendarStep.nextBtn')
                : t('bookingBox.calendarStep.changesBtn')}
      </DefaultButton>
    </StyledSteps.BaseStepContainer>
  )
}
