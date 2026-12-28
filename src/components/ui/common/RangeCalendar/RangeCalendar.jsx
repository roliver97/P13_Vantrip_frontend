import { useTranslation } from 'react-i18next'
import { useEffect, useMemo, useState } from 'react'
import * as S from './RangeCalendar.styles'
import { DateRange } from 'react-date-range'
import { DefaultButton } from '../DefaultButton/DefaultButton'
import 'react-date-range/dist/styles.css'
import 'react-date-range/dist/theme/default.css'

export const RangeCalendar = ({
  initialDates,
  onConfirm,
  onClose,
  variant,
  disabledDates = [],
  title,
  maxDate = null,
  isDisabled = false
}) => {
  const [selectionRange, setSelectionRange] = useState({
    startDate: initialDates?.startDate
      ? new Date(initialDates.startDate)
      : new Date(),
    endDate: initialDates?.endDate
      ? new Date(initialDates.endDate)
      : new Date(),
    key: 'selection'
  })

  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1440) //1440px === desktop

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1440) //1440px === desktop
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const { t } = useTranslation()

  const calendarTitle =
    title === null ? null : title || t('common.components.rangeCalendar.title')
  const maxDateAvailable = useMemo(
    () =>
      maxDate ?? new Date(new Date().setFullYear(new Date().getFullYear() + 1)),
    [maxDate]
  )

  const handleSelection = (ranges) => {
    if (isDisabled) return
    const { startDate, endDate } = ranges.selection
    setSelectionRange(ranges.selection)
    if (variant !== 'modal' && onConfirm) {
      onConfirm(startDate, endDate)
    }
  }

  const handleConfirm = () => {
    if (isDisabled) return
    const { startDate, endDate } = selectionRange
    onConfirm(startDate, endDate)
    onClose()
  }

  const handleClear = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (isDisabled) return

    const today = new Date()
    setSelectionRange({
      startDate: today,
      endDate: today,
      key: 'selection'
    })

    onConfirm?.(null, null)
    if (variant !== 'modal') onClose?.()
  }

  return (
    <S.CalendarContentWrapper $disabled={isDisabled}>
      <S.CalendarTitle>{calendarTitle}</S.CalendarTitle>

      <DateRange
        editableDateInputs={!isDisabled}
        onChange={handleSelection}
        moveRangeOnFirstSelection={false}
        ranges={[selectionRange]}
        rangeColors={['#2b4c3f']}
        months={isDesktop ? 2 : 1}
        direction={isDesktop ? 'horizontal' : 'vertical'}
        minDate={new Date()}
        maxDate={maxDateAvailable}
        disabledDates={disabledDates}
      />
      <S.ClearButton
        type='button'
        variant='clear'
        $variant={variant}
        onClick={(e) => handleClear(e)}
      >
        {t('common.components.rangeCalendar.clearBtn')}
      </S.ClearButton>

      {variant === 'modal' && (
        <S.ButtonsContainer>
          <DefaultButton type='button' variant='cancel' onClick={onClose}>
            {t('common.components.rangeCalendar.cancelBtn')}
          </DefaultButton>
          <DefaultButton type='button' onClick={handleConfirm}>
            {t('common.components.rangeCalendar.applyBtn')}
          </DefaultButton>
        </S.ButtonsContainer>
      )}
    </S.CalendarContentWrapper>
  )
}
