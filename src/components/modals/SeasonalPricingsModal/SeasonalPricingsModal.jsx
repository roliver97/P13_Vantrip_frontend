import { useTranslation } from 'react-i18next'
import { useOverlayContext } from '../../../hooks/useOverlayContext'
import { ModalLayout } from '../../ui/common/ModalLayout/ModalLayout'
import { useMemo, useState } from 'react'
import * as S from './SeasonalPricingsModal.styles'
import { RangeCalendar } from '../../ui/common/RangeCalendar/RangeCalendar'
import { formatDate } from '../../../utils/dateFormat'

const INITIAL_SEASON = {
  seasonName: '',
  startDate: null,
  endDate: null,
  seasonalPricePerDay: ''
}

const CURRENCY_SYMBOLS = {
  eur: '€',
  usd: '$',
  gbp: '£'
}

const getDisabledDatesFromSeasons = (seasons = []) => {
  const dates = []

  seasons.forEach(({ startDate, endDate }) => {
    if (!startDate || !endDate) return
    const current = new Date(startDate)
    const last = new Date(endDate)
    current.setHours(0, 0, 0, 0)
    last.setHours(0, 0, 0, 0)

    while (current <= last) {
      dates.push(new Date(current))
      current.setDate(current.getDate() + 1)
    }
  })

  return dates
}

export const SeasonalPricingsModal = () => {
  const { activeOverlay, closeOverlay, overlayProps } = useOverlayContext()
  const { t, i18n } = useTranslation()

  const isOpen = activeOverlay === 'seasonal'

  const {
    seasonalPricing = [],
    onAddSeason,
    onRemoveSeason
  } = overlayProps || {}
  const [seasons, setSeasons] = useState(seasonalPricing)
  const [newSeason, setNewSeason] = useState(INITIAL_SEASON)
  const [calendarKey, setCalendarKey] = useState(0)

  const disabledDates = useMemo(
    () => getDisabledDatesFromSeasons(seasons),
    [seasons]
  )

  const maxSeasonDate = useMemo(() => {
    const date = new Date()
    date.setFullYear(date.getFullYear() + 2)
    return date
  }, [])

  const handleClose = () => {
    setNewSeason(INITIAL_SEASON)
    closeOverlay()
  }

  const handleSeasonChange = (updates) => {
    setNewSeason((prev) => ({
      ...prev,
      ...updates
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (
      !newSeason.seasonName.trim() ||
      !newSeason.startDate ||
      !newSeason.endDate ||
      Number(newSeason.seasonalPricePerDay) <= 0
    ) {
      return
    }

    const formattedSeason = {
      seasonName: newSeason.seasonName.trim(),
      startDate: newSeason.startDate,
      endDate: newSeason.endDate,
      seasonalPricePerDay: Number(newSeason.seasonalPricePerDay)
    }

    onAddSeason?.(formattedSeason)
    setSeasons((prev) => [...prev, formattedSeason])
    setNewSeason(INITIAL_SEASON)
    setCalendarKey((prev) => prev + 1)
  }

  const handleDeleteSeason = (indexToRemove) => {
    onRemoveSeason?.(indexToRemove)
    setSeasons((prev) => prev.filter((_, index) => index !== indexToRemove))
  }

  const isFormValid =
    Boolean(newSeason.seasonName.trim()) &&
    Boolean(newSeason.startDate) &&
    Boolean(newSeason.endDate) &&
    Number(newSeason.seasonalPricePerDay) > 0

  const currentCurrency = localStorage.getItem('vantrip_currency') || 'eur'
  const currencySymbol = CURRENCY_SYMBOLS[currentCurrency] ?? '€'

  return (
    <ModalLayout
      isOpen={isOpen}
      onClose={handleClose}
      fullWidth={true}
      zIndex={1000}
      title={t('common.modals.seasonalModal.texts.title')}
    >
      <S.SeasonalPricingsForm onSubmit={handleSubmit}>
        <S.FormField>
          <label htmlFor='seasonName'>
            {t('common.modals.seasonalModal.labels.seasonName')}
          </label>
          <input
            id='seasonName'
            name='seasonName'
            type='text'
            value={newSeason.seasonName}
            onChange={(e) => handleSeasonChange({ seasonName: e.target.value })}
            placeholder={t(
              'common.modals.seasonalModal.placeholders.seasonName'
            )}
          />
        </S.FormField>

        <S.FormField>
          <p>{t('common.modals.seasonalModal.labels.range')}</p>
          <RangeCalendar
            title={null}
            variant={'seasonal'}
            key={calendarKey}
            initialDates={{
              startDate: newSeason.startDate,
              endDate: newSeason.endDate
            }}
            onConfirm={(startDate, endDate) =>
              handleSeasonChange({ startDate, endDate })
            }
            disabledDates={disabledDates}
            maxDate={maxSeasonDate}
          />
          <S.DateSelection>
            {newSeason.startDate && newSeason.endDate
              ? `${formatDate(newSeason.startDate, i18n.language)} — ${formatDate(newSeason.endDate, i18n.language)}`
              : t('common.modals.seasonalModal.texts.noDatesSelected')}
          </S.DateSelection>
        </S.FormField>

        <S.FormField>
          <label htmlFor='seasonalPricePerDay'>
            {t('common.modals.seasonalModal.labels.price')} ({currencySymbol})
          </label>
          <input
            id='seasonalPricePerDay'
            name='seasonalPricePerDay'
            type='number'
            min='1'
            value={newSeason.seasonalPricePerDay}
            onChange={(e) =>
              handleSeasonChange({ seasonalPricePerDay: e.target.value })
            }
          />
        </S.FormField>

        <S.SubmitBtn type='submit' disabled={!isFormValid}>
          {t('common.modals.seasonalModal.buttons.addSeason')}
        </S.SubmitBtn>

        <S.SeasonsListContainer>
          <h4>{t('common.modals.seasonalModal.texts.addedSeasonsTitle')}</h4>
          <S.SeasonsListContentWrapper>
            {seasons.length === 0 ? (
              <p>{t('common.modals.seasonalModal.texts.emptySeasons')}</p>
            ) : (
              <S.SeasonsList>
                {seasons.map((season, index) => (
                  <S.SeasonsListItem key={`${season.seasonName}-${index}`}>
                    <strong>{season.seasonName}</strong>
                    <span>
                      {formatDate(season.startDate, i18n.language)} -{' '}
                      {formatDate(season.endDate, i18n.language)}
                    </span>
                    <span>
                      {season.seasonalPricePerDay}
                      {currencySymbol}{' '}
                      {t('common.modals.seasonalModal.texts.perDaySufix')}
                    </span>

                    <button
                      type='button'
                      onClick={() => handleDeleteSeason(index)}
                      aria-label={'Remove season button'}
                    >
                      ×
                    </button>
                  </S.SeasonsListItem>
                ))}
              </S.SeasonsList>
            )}
          </S.SeasonsListContentWrapper>
        </S.SeasonsListContainer>
      </S.SeasonalPricingsForm>
    </ModalLayout>
  )
}
