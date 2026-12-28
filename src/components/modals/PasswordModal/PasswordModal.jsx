import { useTranslation } from 'react-i18next'
import { useOverlayContext } from '../../../hooks/useOverlayContext'
import { FlexContainer } from '../../ui/common/FlexContainer/FlexContainer'
import { ModalLayout } from '../../ui/common/ModalLayout/ModalLayout'
import * as S from './PasswordModal.styles'
import { useState } from 'react'
import { useFetch } from '../../../hooks/useFetch'
import { useAuthContext } from '../../../hooks/useAuthContext'
import { ErrorModal } from '../../ui/common/ErrorModal/ErrorModal'
import { updatePasswordService } from '../../../services/users/usersService'

export const PasswordModal = () => {
  const { activeOverlay, closeOverlay } = useOverlayContext()
  const { t } = useTranslation()
  const { token } = useAuthContext()
  const { loading, error, executeFetch } = useFetch(800, false)
  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: ''
  })

  const isOpen = activeOverlay === 'password'

  const handleChange = (e) => {
    const { name, value } = e.target
    setPasswords((prev) => ({ ...prev, [name]: value }))
  }

  const handleClose = () => {
    setPasswords({ currentPassword: '', newPassword: '' })
    closeOverlay()
  }

  const handleSubmit = async (e) => {
    e?.preventDefault()

    const result = await executeFetch(() =>
      updatePasswordService(passwords, token)
    )

    if (result) {
      setPasswords({ currentPassword: '', newPassword: '' })
      closeOverlay()
    }
  }

  return (
    <ModalLayout
      isOpen={isOpen}
      onClose={handleClose}
      zIndex={1000}
      title={t('common.modals.passwordModal.title')}
    >
      <FlexContainer>
        <S.PasswordForm onSubmit={handleSubmit}>
          <S.FormField>
            <label>{t('common.modals.passwordModal.form.currentLabel')}</label>
            <input
              type='password'
              name='currentPassword'
              value={passwords.currentPassword}
              onChange={handleChange}
              required
            />
          </S.FormField>
          <S.FormField>
            <label>{t('common.modals.passwordModal.form.newLabel')}</label>
            <input
              type='password'
              name='newPassword'
              value={passwords.newPassword}
              onChange={handleChange}
              required
            />
          </S.FormField>

          {error ? (
            <ErrorModal message={error} onRetry={handleSubmit} />
          ) : (
            <S.SubmitBtn type='submit' disabled={loading}>
              {loading
                ? t('common.modals.passwordModal.form.submitBtn.loading')
                : t('common.modals.passwordModal.form.submitBtn.applyChanges')}
            </S.SubmitBtn>
          )}
        </S.PasswordForm>
      </FlexContainer>
    </ModalLayout>
  )
}
