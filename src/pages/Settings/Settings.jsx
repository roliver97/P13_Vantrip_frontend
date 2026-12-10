import { useTranslation } from 'react-i18next'
import * as S from './Settings.styles'
import { useAuthContext } from '../../hooks/useAuthContext'
import { useNavigate, useParams } from 'react-router-dom'
import { useFetch } from '../../hooks/useFetch'
import { useState } from 'react'
import { ErrorModal } from '../../components/ui/common/ErrorModal/ErrorModal'
import { useOverlayContext } from '../../hooks/useOverlayContext'
import { cropSquareAvatar } from '../../utils/cropSquareAvatar'

export const Settings = () => {
  const { t } = useTranslation()
  const { id } = useParams()
  const navigate = useNavigate()
  const { user, updateProfile } = useAuthContext()
  const { loading, error, executeFetch, setError } = useFetch(800, false)
  const { openPasswordModal } = useOverlayContext()

  const [formData, setFormData] = useState({
    firstName: undefined,
    lastName: undefined,
    username: undefined,
    email: undefined,
    avatar: null
  })

  const targetUserId = id || user?._id
  const MAX_AVATAR_SIZE_MB = 2
  const MAX_AVATAR_SIZE_BYTES = MAX_AVATAR_SIZE_MB * 1024 * 1024

  const formValues = {
    firstName:
      formData.firstName !== undefined
        ? formData.firstName
        : user?.firstName || '',
    lastName:
      formData.lastName !== undefined
        ? formData.lastName
        : user?.lastName || '',
    username:
      formData.username !== undefined
        ? formData.username
        : user?.username || '',
    email: formData.email !== undefined ? formData.email : user?.email || '',
    avatar: formData.avatar !== undefined ? formData.avatar : null
  }

  const handleChange = async (e) => {
    const { name, value, files } = e.target

    if (name === 'avatar') {
      const file = files?.[0]
      if (!file) {
        setError(null)
        setFormData((prev) => ({ ...prev, avatar: null }))
        return
      }
      if (file.size > MAX_AVATAR_SIZE_BYTES) {
        setError(`File is too large. Max size is ${MAX_AVATAR_SIZE_MB} MB`)
        e.target.value = ''
        setFormData((prev) => ({ ...prev, avatar: null }))
        return
      }

      try {
        const squaredAvatar = await cropSquareAvatar(file)
        setError(null)
        setFormData((prev) => ({ ...prev, avatar: squaredAvatar }))
      } catch (err) {
        setError(err.message || 'Error uploading your avatar')
        e.target.value = ''
        setFormData((prev) => ({ ...prev, avatar: null }))
      }
      return
    }

    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e?.preventDefault()
    const dataToSend = new FormData()

    if (
      formData.firstName !== undefined &&
      formData.firstName.trim() !== user?.firstName
    ) {
      dataToSend.append('firstName', formData.firstName.trim())
    }
    if (
      formData.lastName !== undefined &&
      formData.lastName.trim() !== user?.lastName
    ) {
      dataToSend.append('lastName', formData.lastName.trim())
    }
    if (
      formData.username !== undefined &&
      formData.username.trim() !== user?.username
    ) {
      dataToSend.append('username', formData.username.trim())
    }
    if (
      formData.email !== undefined &&
      formData.email.trim().toLowerCase() !== user?.email
    ) {
      dataToSend.append('email', formData.email.trim().toLowerCase())
    }
    if (formValues.avatar) {
      dataToSend.append('avatar', formValues.avatar)
    }

    const updatedUser = await executeFetch(() =>
      updateProfile(targetUserId, dataToSend)
    )

    if (updatedUser) {
      setFormData({
        firstName: undefined,
        lastName: undefined,
        username: undefined,
        email: undefined,
        avatar: null
      })
    }
  }

  const isOwnSettings = Boolean(user?._id === id)
  const isAdmin = user?.role === 'admin'
  if (!isOwnSettings && !isAdmin)
    return (
      <ErrorModal
        message={t('settings.errors.notOwnSettings')}
        onRetry={() => navigate(`/`)}
        buttonCTAText={t('error.returnCTA')}
      />
    )

  return (
    <S.SettingsContainer>
      <S.BlurredBg src={user?.avatar} alt='' aria-hidden='true' />
      <S.AvatarWrapper>
        <S.MainImg src={user?.avatar} alt="User's Avatar" />
      </S.AvatarWrapper>
      <S.TitleWrapper>
        {user?.firstName} {user?.lastName}
      </S.TitleWrapper>

      <S.SettingsForm onSubmit={handleSubmit}>
        <S.FormField>
          <label>{t('settings.form.labels.name')}</label>
          <input
            type='text'
            name='firstName'
            placeholder={t('settings.form.labels.name')}
            value={formValues.firstName}
            onChange={handleChange}
            required
          />
        </S.FormField>
        <S.FormField>
          <label>{t('settings.form.labels.lastName')}</label>
          <input
            type='text'
            name='lastName'
            placeholder={t('settings.form.labels.lastName')}
            value={formValues.lastName}
            onChange={handleChange}
            required
          />
        </S.FormField>
        <S.FormField>
          <label>{t('settings.form.labels.username')}</label>
          <input
            type='text'
            name='username'
            placeholder={t('settings.form.labels.username')}
            value={formValues.username}
            onChange={handleChange}
            required
          />
        </S.FormField>
        <S.FormField>
          <label>{t('settings.form.labels.email')}</label>
          <input
            type='email'
            name='email'
            placeholder={t('settings.form.labels.email')}
            value={formValues.email}
            onChange={handleChange}
            required
          />
        </S.FormField>
        <S.FormField>
          <label>{t('settings.form.labels.avatar')}</label>
          <input
            type='file'
            name='avatar'
            accept='.jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp'
            onChange={handleChange}
          />
        </S.FormField>
        <S.FormField>
          <label>{t('settings.form.labels.password')}</label>
          <S.PasswordBtn
            type='button'
            onClick={() => openPasswordModal({ userId: targetUserId })}
          >
            {t('settings.form.passwordBtn')}
          </S.PasswordBtn>
        </S.FormField>

        {error ? (
          <ErrorModal message={error} onRetry={handleSubmit} />
        ) : (
          <S.SubmitBtn type='submit' disabled={loading}>
            {loading
              ? t('settings.form.submitBtn.loading')
              : t('settings.form.submitBtn.applyChanges')}
          </S.SubmitBtn>
        )}
      </S.SettingsForm>
    </S.SettingsContainer>
  )
}
