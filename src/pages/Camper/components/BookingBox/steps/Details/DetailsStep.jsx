import { useState } from 'react'
import * as S from './DetailsStep.styles'
import * as StyledSteps from '../Steps.styles'
import { DefaultButton } from '../../../../../../components/ui/common/DefaultButton/DefaultButton'
import { useTranslation } from 'react-i18next'
import { useCamperContext } from '../../../../../../hooks/useCamperContext'
import { useAuthContext } from '../../../../../../hooks/useAuthContext'

const EMPTY_DETAILS_FIELDS = {
  name: '',
  email: '',
  phone: ''
}

export const DetailsStep = ({ onNext }) => {
  const { t } = useTranslation()
  const { bookingData, updateBookingData } = useCamperContext()
  const { user } = useAuthContext()

  const fullName = [user?.firstName, user?.lastName].filter(Boolean).join(' ')

  const [values, setValues] = useState({
    camper: bookingData.details?.camper || '',
    name: bookingData.details?.name || fullName || '',
    email: bookingData.details?.email || user.email || '',
    phone: bookingData.details?.phone || ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  const phoneDigitsCount = values.phone.replace(/\D/g, '').length
  const isValidPhone = phoneDigitsCount >= 7 && phoneDigitsCount <= 15

  const isValidForm =
    Object.values(values).every(
      (value) => typeof value === 'string' && value.trim() !== ''
    ) && isValidPhone
  // With "every", if a single condition fails, it returns false.

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!isValidForm) return

    const trimmedDetails = Object.fromEntries(
      Object.entries(values).map(([key, val]) => [key, val.trim()])
    )

    updateBookingData({ details: trimmedDetails })
    onNext()
  }

  const handleClear = () => {
    setValues((prev) => ({
      ...prev,
      ...EMPTY_DETAILS_FIELDS
    }))

    updateBookingData({
      details: EMPTY_DETAILS_FIELDS
    })
  }

  return (
    <StyledSteps.BaseStepContainer>
      <S.TitlesWrapper>
        {t('pages.camper.bookingBox.detailsStep.title')}
      </S.TitlesWrapper>
      <S.FormContainer onSubmit={handleSubmit}>
        <S.FieldsContainer>
          <S.FieldWrapper>
            <label htmlFor='name'>
              {t('pages.camper.bookingBox.detailsStep.nameField.label')}
            </label>
            <input
              id='name'
              type='text'
              name='name'
              autoComplete='name'
              placeholder={t(
                'pages.camper.bookingBox.detailsStep.nameField.placeholder'
              )}
              value={values.name}
              onChange={handleChange}
              required
            />
          </S.FieldWrapper>

          <S.FieldWrapper>
            <label htmlFor='email'>
              {t('pages.camper.bookingBox.detailsStep.emailField.label')}
            </label>
            <input
              id='email'
              type='email'
              name='email'
              autoComplete='email'
              placeholder={t(
                'pages.camper.bookingBox.detailsStep.emailField.placeholder'
              )}
              value={values.email}
              onChange={handleChange}
              required
            />
          </S.FieldWrapper>

          <S.FieldWrapper>
            <label htmlFor='phone'>
              {t('pages.camper.bookingBox.detailsStep.phoneField.label')}
            </label>
            <input
              id='phone'
              type='tel'
              name='phone'
              autoComplete='tel'
              placeholder={t(
                'pages.camper.bookingBox.detailsStep.phoneField.placeholder'
              )}
              value={values.phone}
              onChange={handleChange}
              required
            />
          </S.FieldWrapper>
        </S.FieldsContainer>

        <S.ClearButton type='button' variant={'clear'} onClick={handleClear}>
          {t('pages.camper.bookingBox.detailsStep.clearBtn')}
        </S.ClearButton>

        <DefaultButton type='submit' disabled={!isValidForm}>
          {t('pages.camper.bookingBox.detailsStep.submitBtn')}
        </DefaultButton>
      </S.FormContainer>
    </StyledSteps.BaseStepContainer>
  )
}
