import { useTranslation } from 'react-i18next'
import { useOverlayContext } from '../../../hooks/useOverlayContext'
import { ModalLayout } from '../../ui/common/ModalLayout/ModalLayout'

export const SeasonalPricingsModal = () => {
  const { activeOverlay, closeOverlay } = useOverlayContext()
  const { t } = useTranslation()
  const isOpen = activeOverlay === 'seasonal'
  const handleClose = () => {
    closeOverlay()
  }

  return (
    <ModalLayout
      isOpen={isOpen}
      onClose={handleClose}
      zIndex={1000}
      title={t('seasonalModal.title')}
    >
      <p>HOLA</p>
    </ModalLayout>
  )
}
