import { useOverlayContext } from '../../../hooks/useOverlayContext'
import * as S from './ConfirmationModal.styles'
import { ModalLayout } from '../../ui/common/ModalLayout/ModalLayout'
import { FlexContainer } from '../../ui/common/FlexContainer/FlexContainer'
import { useTranslation } from 'react-i18next'

export const ConfirmationModal = () => {
  const { activeOverlay, closeOverlay, overlayProps } = useOverlayContext()
  const { t } = useTranslation()

  const { onConfirm, title, label, submitLabel, buttonVariant } = overlayProps

  const isOpen = activeOverlay === 'confirmation'

  const handleClose = () => {
    closeOverlay()
  }

  const handleSubmit = (e) => {
    e?.preventDefault()
    const confirmAction = onConfirm
    closeOverlay()
    confirmAction?.()
  }

  return (
    <ModalLayout
      isOpen={isOpen}
      onClose={handleClose}
      zIndex={1000}
      title={title}
    >
      <FlexContainer>
        <S.ConfirmationForm onSubmit={handleSubmit}>
          <label>{label}</label>
          <S.SubmitBtn type='submit' variant={buttonVariant}>
            {submitLabel ??
              t('common.modals.confirmationModal.defaultSubmitLabel')}
          </S.SubmitBtn>
        </S.ConfirmationForm>
      </FlexContainer>
    </ModalLayout>
  )
}
