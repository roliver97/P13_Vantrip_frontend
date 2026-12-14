import { useNavigate } from 'react-router-dom'
import { useFetch } from '../../hooks/useFetch'
import { useTranslation } from 'react-i18next'
import { ErrorModal } from '../../components/ui/common/ErrorModal/ErrorModal'
import { useOverlayContext } from '../../hooks/useOverlayContext'
import * as S from './CreateCamper.styles'
import { useRef, useState } from 'react'
import { createCamperService } from '../../services/campers/campersService'
import { useAuthContext } from '../../hooks/useAuthContext'
import { ImageSlider } from '../../components/ui/common/ImageSlider/ImageSlider'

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

const MAX_IMAGES = 8

export const CreateCamper = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { loading, error, executeFetch, setError } = useFetch(800, false)
  const { openSeasonalPricingsModal } = useOverlayContext()
  const { token } = useAuthContext()

  const [formData, setFormData] = useState(INITIAL_FORM)
  const [seasonalPricing, setSeasonalPricing] = useState([])

  const [images, setImages] = useState([])
  const [currentImgIndex, setCurrentImgIndex] = useState(0)
  const [previewImagesUrls, setPreviewImagesUrls] = useState([])

  const imagesInputRef = useRef(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleImagesChange = (e) => {
    const selectedFiles = Array.from(e.target.files || [])
    if (selectedFiles.length === 0) return

    const updatedImages = [...images, ...selectedFiles].slice(0, MAX_IMAGES)
    const urls = updatedImages.map((file) => URL.createObjectURL(file))
    setImages(updatedImages)
    setPreviewImagesUrls(urls)

    e.target.value = ''
  }

  const handleDeleteImage = () => {
    if (previewImagesUrls.length === 0) return
    URL.revokeObjectURL(previewImagesUrls[currentImgIndex])

    const updatedImages = images.filter((_, index) => index !== currentImgIndex)
    const updatedUrls = previewImagesUrls.filter(
      (_, index) => index !== currentImgIndex
    )

    setImages(updatedImages)
    setPreviewImagesUrls(updatedUrls)

    setCurrentImgIndex((prev) =>
      prev >= updatedUrls.length ? Math.max(0, updatedUrls.length - 1) : prev
    )
  }

  const handleImagesClick = () => {
    imagesInputRef.current?.click()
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
        <S.PreviewsContainer>
          <S.ImageSliderWrapper>
            <ImageSlider
              style={{ position: 'relative' }}
              images={
                previewImagesUrls.length > 0
                  ? previewImagesUrls
                  : ['./src/assets/images/default_van_error_1.jpg']
              }
              externalCurrentIndex={currentImgIndex}
              onIndexChange={setCurrentImgIndex}
            />
            <S.ImagesOptionsWrapper>
              {previewImagesUrls.length > 0 && (
                <S.DeleteImageBtn type='button' onClick={handleDeleteImage}>
                  <img
                    src='./src/assets/icons/bin-icon.svg'
                    alt='Delete image icon'
                  />
                </S.DeleteImageBtn>
              )}
              <p>{previewImagesUrls.length}/8</p>
            </S.ImagesOptionsWrapper>
            <S.FormField>
              <label htmlFor='images'>
                {t('createCamper.form.labels.images')}
              </label>
              <input
                ref={imagesInputRef}
                id='images'
                name='images'
                type='file'
                accept='.jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp'
                multiple
                onChange={handleImagesChange}
                style={{ display: 'none' }}
              />
              <S.FakeInputWrapper>
                <S.ImagesFakeInput
                  type='button'
                  onClick={handleImagesClick}
                  disabled={previewImagesUrls.length === 8}
                  $disabled={previewImagesUrls.length === 8}
                >
                  {previewImagesUrls.length === 8
                    ? t('createCamper.form.fakeInputBtn.full')
                    : previewImagesUrls.length > 0
                      ? t('createCamper.form.fakeInputBtn.some')
                      : t('createCamper.form.fakeInputBtn.empty')}
                </S.ImagesFakeInput>
                <p>{previewImagesUrls.length}/8</p>
              </S.FakeInputWrapper>
            </S.FormField>
          </S.ImageSliderWrapper>
          <S.PreviewValuesWrapper>
            {Object.entries(formData).map(([key, value]) => (
              <S.PreviewField key={key}>
                <p>{t(`createCamper.form.labels.${key}`)}</p>
                <span>{value || '—'}</span>
              </S.PreviewField>
            ))}
          </S.PreviewValuesWrapper>
        </S.PreviewsContainer>

        <S.InputsContainer>
          <S.Title>{t('createCamper.title')}</S.Title>
          <S.FormField>
            <label htmlFor='title'>{t('createCamper.form.labels.title')}</label>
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
            <label htmlFor='brand'>{t('createCamper.form.labels.brand')}</label>
            <input
              id='brand'
              name='brand'
              type='text'
              value={formData.brand}
              onChange={handleChange}
              required
            />
          </S.FormField>

          <S.FormField>
            <label htmlFor='modelName'>
              {t('createCamper.form.labels.modelName')}
            </label>
            <input
              id='modelName'
              name='modelName'
              type='text'
              value={formData.modelName}
              onChange={handleChange}
              required
            />
          </S.FormField>

          <S.FormField>
            <label htmlFor='location'>
              {t('createCamper.form.labels.location')}
            </label>
            <input
              id='location'
              name='location'
              type='text'
              value={formData.location}
              onChange={handleChange}
              required
            />
          </S.FormField>

          <S.FormField>
            <label htmlFor='capacity'>
              {t('createCamper.form.labels.capacity')}
            </label>
            <input
              id='capacity'
              name='capacity'
              type='number'
              value={formData.capacity}
              onChange={handleChange}
              required
            />
          </S.FormField>

          <S.FormField>
            <label htmlFor='defaultPricePerDay'>
              {t('createCamper.form.labels.defaultPricePerDay')}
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
            <label>{t('createCamper.form.labels.seasonalPricings')}</label>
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
                ? t('createCamper.form.seasonalPricingsBtn.dynamicModifyPrefix')
                : t('createCamper.form.seasonalPricingsBtn.dynamicAddPrefix')}
              {t('createCamper.form.seasonalPricingsBtn.CTA')}
            </S.SeasonalPricingsBtn>
          </S.FormField>

          {error ? (
            <ErrorModal message={error} onRetry={handleSubmit} />
          ) : (
            <S.SubmitBtn type='submit' disabled={loading}>
              {loading
                ? t('createCamper.form.submitBtn.loading')
                : t('createCamper.form.submitBtn.create')}
            </S.SubmitBtn>
          )}
        </S.InputsContainer>
      </S.CreateCamperForm>
    </S.CreateCamperContainer>
  )
}
