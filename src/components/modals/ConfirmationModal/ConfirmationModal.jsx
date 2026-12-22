import { useOverlayContext } from '../../../hooks/useOverlayContext'
import * as S from './ConfirmationModal.styles'
import { ModalLayout } from '../../ui/common/ModalLayout/ModalLayout'
import { FlexContainer } from '../../ui/common/FlexContainer/FlexContainer'

export const ConfirmationModal = () => {
  const { activeOverlay, closeOverlay, overlayProps } = useOverlayContext()

  const { onConfirm, title, label, submitLabel } = overlayProps

  const isOpen = activeOverlay === 'confirmation'

  const handleClose = () => {
    closeOverlay()
  }

  const handleSubmit = (e) => {
    e?.preventDefault()
    onConfirm()
    handleClose()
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
          <S.SubmitBtn type='submit' variant='cancel'>
            {submitLabel ?? 'CONFIRM'}
          </S.SubmitBtn>
        </S.ConfirmationForm>
      </FlexContainer>
    </ModalLayout>
  )
}
