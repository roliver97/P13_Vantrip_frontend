import { useTranslation } from 'react-i18next'
import * as S from './Settings.styles'
import { useAuthContext } from '../../hooks/useAuthContext'
import { useParams } from 'react-router-dom'
import { useState } from 'react'

export const Settings = () => {
  const { t } = useTranslation()
  const { id } = useParams()
  const { user, updateProfile } = useAuthContext()
  const [formData, setFormData] = useState({
    firstName: undefined,
    lastName: undefined,
    username: undefined,
    email: undefined,
    password: '',
    avatar: null
  })
  const [error, setError] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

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
    password: formData.password,
    avatar: formData.avatar !== undefined ? formData.avatar : null
  }

  const handleChange = (e) => {
    const { name, value, files } = e.target

    if (error) setError(null)

    if (name === 'avatar') {
      setFormData((prev) => ({ ...prev, avatar: files?.[0] || null }))
      return
    }

    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setIsSubmitting(true)

    try {
      const targetUserId = id || user?._id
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
      await updateProfile(targetUserId, dataToSend)
    } catch (error) {
      setError(error.message)
    } finally {
      setIsSubmitting(false)
      setFormData({
        firstName: undefined,
        lastName: undefined,
        username: undefined,
        email: undefined,
        password: '',
        avatar: null
      })
    }
  }

  const isOwnSettings = Boolean(user?._id === id)
  const isAdmin = user?.role === 'admin'
  if (!isOwnSettings && !isAdmin) return <Error></Error>

  return (
    <S.SettingsContainer>
      <S.AvatarWrapper>
        <S.BlurredBg src={user?.avatar} alt='' aria-hidden='true' />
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
          <label>{t('settings.form.labels.avatar')}</label>
          <input
            type='file'
            name='avatar'
            accept='image/*'
            onChange={handleChange}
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
          <label>{t('settings.form.labels.password')}</label>
          <p></p>
        </S.FormField>

        <S.SubmitBtn type='submit' disabled={isSubmitting}>
          {isSubmitting
            ? t('settings.form.submitBtn.loading')
            : t('settings.form.submitBtn.applyChanges')}
        </S.SubmitBtn>
      </S.SettingsForm>
    </S.SettingsContainer>
  )
}
