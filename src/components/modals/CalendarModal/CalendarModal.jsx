import { RangeCalendar } from '../../ui/common/RangeCalendar/RangeCalendar'
import { useOverlayContext } from '../../../hooks/useOverlayContext'
import * as S from './CalendarModal.styles'
import { useTranslation } from 'react-i18next'

export const CalendarModal = () => {
  const { activeOverlay, overlayProps, closeOverlay } = useOverlayContext()
  const { t } = useTranslation()

  const isOpen = activeOverlay === 'calendar'
  if (!isOpen) return null

  return (
    <S.CalendarModalLayout
      isOpen={isOpen}
      onClose={closeOverlay}
      zIndexOverlay={1000}
      autoHeight={true}
    >
      <RangeCalendar
        title={t('common.modals.calendarModal.title')}
        onClose={closeOverlay}
        variant={'modal'}
        {...overlayProps}
      />
    </S.CalendarModalLayout>
  )
}
