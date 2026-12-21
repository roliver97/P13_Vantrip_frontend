import { useOverlayContext } from '../../../hooks/useOverlayContext'
import * as S from './InputModal.styles'
import { useState } from 'react'
import { ModalLayout } from '../../ui/common/ModalLayout/ModalLayout'
import { FlexContainer } from '../../ui/common/FlexContainer/FlexContainer'

export const InputModal = () => {
  const { activeOverlay, overlayProps, closeOverlay } = useOverlayContext()

  const {
    label,
    title,
    placeholder,
    initialValue = '',
    onModalSubmit,
    inputType = 'text',
    submitLabel,
    required = true
  } = overlayProps || {}

  const [localInput, setLocalInput] = useState(initialValue)

  const isOpen = activeOverlay === 'input'

  const handleClose = () => {
    setLocalInput('')
    closeOverlay()
  }

  const handleSubmit = (e) => {
    e?.preventDefault()
    onModalSubmit(localInput.trim())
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
        <S.InputForm onSubmit={handleSubmit}>
          <S.FormField>
            <label>{label}</label>
            {inputType === 'textarea' ? (
              <textarea
                id='generic-input-modal'
                value={localInput}
                placeholder={placeholder}
                onChange={(e) => setLocalInput(e.target.value)}
                required={required}
                autoFocus
              />
            ) : (
              <input
                id='generic-input-modal'
                type={inputType}
                value={localInput}
                placeholder={placeholder}
                onChange={(e) => setLocalInput(e.target.value)}
                required={required}
                autoFocus
              />
            )}
          </S.FormField>

          <S.SubmitBtn type='submit' disabled={!localInput}>
            {submitLabel ?? 'SUBMIT'}
          </S.SubmitBtn>
        </S.InputForm>
      </FlexContainer>
    </ModalLayout>
  )
}
