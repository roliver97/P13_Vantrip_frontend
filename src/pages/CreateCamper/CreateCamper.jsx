import { useNavigate } from 'react-router-dom'
import { useFetch } from '../../hooks/useFetch'
import { useTranslation } from 'react-i18next'
import { ErrorModal } from '../../components/ui/common/ErrorModal/ErrorModal'
import { useOverlayContext } from '../../hooks/useOverlayContext'
import * as S from './CreateCamper.styles'
import { useState } from 'react'
import { createCamperService } from '../../services/campers/campersService'
import { useAuthContext } from '../../hooks/useAuthContext'

const INITIAL_FORM = {
  title: '',
  brand: '',
  modelName: '',
  defaultPricePerDay: '',
  capacity: '',
  description: '',
  location: '',
  province: ''
}

export const CreateCamper = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { loading, error, executeFetch, setError } = useFetch(800, false)
  const { openSeasonalPricingsModal } = useOverlayContext()
  const { token } = useAuthContext()

  const [formData, setFormData] = useState(INITIAL_FORM)
  const [images, setImages] = useState([])
  const [seasonalPricing, setSeasonalPricing] = useState([])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleImagesChange = (e) => {
    const files = Array.from(e.target.files || [])
    setImages(files)
  }

  const handleAddSeason = (newSeason) => {
    setSeasonalPricing((prev) => [
      ...prev,
      {
        seasonName: newSeason.seasonName.trim(),
        startDate: newSeason.startDate,
        endDate: newSeason.endDate,
        seasonalPricePerDay: Number(newSeason.seasonalPricePerDay)
      }
    ])
  }

  const handleRemoveSeason = (indexToRemove) => {
    setSeasonalPricing((prev) =>
      prev.filter((_, index) => index !== indexToRemove)
    )
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)

    const payload = new FormData()
    Object.entries(formData).forEach(([key, value]) => {
      payload.append(key, typeof value === 'string' ? value.trim() : value)
    })

    if (seasonalPricing.length > 0) {
      payload.append('seasonalPricing', JSON.stringify(seasonalPricing))
    }

    images.forEach((file) => {
      payload.append('images', file)
    })
    const createdCamper = await executeFetch(() =>
      createCamperService(payload, token)
    )

    if (createdCamper) {
      const camperId = createdCamper?._id || createdCamper?.data?._id
      navigate(camperId ? `/campers/${camperId}` : '/')
    }
  }

  return (
    <S.CreateCamperContainer>
      <S.CreateCamperForm onSubmit={handleSubmit}>
        <S.Title>{t('createCamper.title')}</S.Title>

        <S.FormField>
          <label htmlFor='title'>{t('createCamper.labels.title')}</label>
          <input
            id='title'
            name='title'
            type='text'
            value={formData.title}
            onChange={handleChange}
            required
          />
        </S.FormField>

        <S.FormField>
          <label htmlFor='defaultPricePerDay'>
            {t('createCamper.labels.defaultPricePerDay')}
          </label>
          <input
            id='defaultPricePerDay'
            name='defaultPricePerDay'
            type='number'
            min='1'
            value={formData.defaultPricePerDay}
            onChange={handleChange}
            required
          />
        </S.FormField>

        <S.FormField>
          <label>{t('createCamper.labels.seasonalPricings')}</label>
          <S.SeasonalPricingsBtn
            type='button'
            onClick={() =>
              openSeasonalPricingsModal({
                seasonalPricing,
                onAddSeason: handleAddSeason,
                onRemoveSeason: handleRemoveSeason
              })
            }
          >
            {seasonalPricing.length > 0
              ? t('createCamper.seasonalPricingsBtn.dynamicModifyPrefix')
              : t('createCamper.seasonalPricingsBtn.dynamicAddPrefix')}
            {t('createCamper.seasonalPricingsBtn.CTA')}
          </S.SeasonalPricingsBtn>
        </S.FormField>

        <S.FormField>
          <label htmlFor='images'>{t('createCamper.labels.images')}</label>
          <input
            id='images'
            name='images'
            type='file'
            accept='.jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp'
            multiple
            onChange={handleImagesChange}
          />
        </S.FormField>

        {error ? (
          <ErrorModal message={error} onRetry={handleSubmit} />
        ) : (
          <S.SubmitBtn type='submit' disabled={loading}>
            {loading
              ? t('createCamper.submitBtn.loading')
              : t('createCamper.submitBtn.create')}
          </S.SubmitBtn>
        )}
      </S.CreateCamperForm>
    </S.CreateCamperContainer>
  )
}
