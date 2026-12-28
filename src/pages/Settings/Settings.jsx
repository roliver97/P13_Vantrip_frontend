import { useTranslation } from 'react-i18next'
import * as S from './Settings.styles'
import { useAuthContext } from '../../hooks/useAuthContext'
import { useNavigate, useParams } from 'react-router-dom'
import { useFetch } from '../../hooks/useFetch'
import { useState, useRef } from 'react'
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

  const avatarInputRef = useRef(null)

  const [formData, setFormData] = useState({
    firstName: undefined,
    lastName: undefined,
    username: undefined,
    email: undefined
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
    email: formData.email !== undefined ? formData.email : user?.email || ''
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleAvatarClick = () => {
    if (!loading) {
      avatarInputRef.current?.click()
    }
  }

  const handleAvatarChange = async (e) => {
    const file = e.target.files?.[0]
    if (!file) {
      return
    }
    if (file.size > MAX_AVATAR_SIZE_BYTES) {
      setError(`File is too large. Max size is ${MAX_AVATAR_SIZE_MB} MB`)
      e.target.value = ''
      return
    }

    try {
      const squaredAvatar = await cropSquareAvatar(file)
      setError(null)

      const avatarData = new FormData()
      avatarData.append('avatar', squaredAvatar)

      await executeFetch(() => updateProfile(targetUserId, avatarData))
    } catch (err) {
      setError(err.message || 'Error uploading your avatar')
    } finally {
      e.target.value = ''
    }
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

    const updatedUser = await executeFetch(() =>
      updateProfile(targetUserId, dataToSend)
    )

    if (updatedUser) {
      setFormData({
        firstName: undefined,
        lastName: undefined,
        username: undefined,
        email: undefined
      })
    }
  }

  const isOwnSettings = Boolean(user?._id === id)
  const isAdmin = user?.role === 'admin'
  if (!isOwnSettings && !isAdmin)
    return (
      <ErrorModal
        message={t('pages.settings.errors.notOwnSettings')}
        onRetry={() => navigate(`/`)}
        buttonCTAText={t('common.components.error.returnCTA')}
      />
    )

  return (
    <S.SettingsContainer>
      <S.BlurredBg src={user?.avatar} alt='' aria-hidden='true' />
      <S.AvatarWrapper>
        <S.TitleWrapper>
          {user?.firstName} {user?.lastName}
        </S.TitleWrapper>
        <S.ImageWrapper>
          <S.MainImg src={user?.avatar} alt="User's Avatar" />
          <S.IconOverlay onClick={handleAvatarClick} />
        </S.ImageWrapper>
        <input
          ref={avatarInputRef}
          type='file'
          name='avatar'
          accept='.jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp'
          onChange={handleAvatarChange}
          disabled={loading}
          style={{ display: 'none' }}
        />
        <S.AvatarFakeInput type='button' onClick={handleAvatarClick}>
          {loading
            ? t('pages.settings.form.submitBtn.loading')
            : t('pages.settings.form.fakeInputBtn')}
        </S.AvatarFakeInput>
      </S.AvatarWrapper>

      <S.SettingsForm onSubmit={handleSubmit}>
        <S.FormField>
          <label>{t('pages.settings.form.labels.name')}</label>
          <input
            type='text'
            name='firstName'
            placeholder={t('pages.settings.form.labels.name')}
            value={formValues.firstName}
            onChange={handleChange}
            required
          />
        </S.FormField>
        <S.FormField>
          <label>{t('pages.settings.form.labels.lastName')}</label>
          <input
            type='text'
            name='lastName'
            placeholder={t('pages.settings.form.labels.lastName')}
            value={formValues.lastName}
            onChange={handleChange}
            required
          />
        </S.FormField>
        <S.FormField>
          <label>{t('pages.settings.form.labels.username')}</label>
          <input
            type='text'
            name='username'
            placeholder={t('pages.settings.form.labels.username')}
            value={formValues.username}
            onChange={handleChange}
            required
          />
        </S.FormField>
        <S.FormField>
          <label>{t('pages.settings.form.labels.email')}</label>
          <input
            type='email'
            name='email'
            placeholder={t('pages.settings.form.labels.email')}
            value={formValues.email}
            onChange={handleChange}
            required
          />
        </S.FormField>

        <S.FormField>
          <label>{t('pages.settings.form.labels.password')}</label>
          <S.PasswordBtn type='button' onClick={() => openPasswordModal()}>
            {t('pages.settings.form.passwordBtn')}
          </S.PasswordBtn>
        </S.FormField>

        {error ? (
          <ErrorModal message={error} onRetry={handleSubmit} />
        ) : (
          <S.SubmitBtn type='submit' disabled={loading}>
            {loading
              ? t('pages.settings.form.submitBtn.loading')
              : t('pages.settings.form.submitBtn.applyChanges')}
          </S.SubmitBtn>
        )}
      </S.SettingsForm>
    </S.SettingsContainer>
  )
}
