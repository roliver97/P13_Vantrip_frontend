import { useNavigate, useParams } from 'react-router-dom'
import { useFetch } from '../../hooks/useFetch'
import { useTranslation } from 'react-i18next'
import { ErrorModal } from '../../components/ui/common/ErrorModal/ErrorModal'
import { useOverlayContext } from '../../hooks/useOverlayContext'
import * as S from './CamperEditor.styles'
import { useEffect, useRef, useState } from 'react'
import {
  createCamperService,
  deleteCamperImageService,
  deleteCamperService,
  getCamper,
  updateCamperService,
  updateCamperStatusService
} from '../../services/campers/campersService'
import { useAuthContext } from '../../hooks/useAuthContext'
import { ItemsSlider } from '../../components/ui/common/ItemsSlider/ItemsSlider'
import { Spinner } from '../../components/ui/common/Spinner/Spinner'
import binIcon from '../../assets/icons/bin-icon.svg'
import defaultVanImg from '../../assets/images/default_van_error_1.jpg'
import { LocationAutocompleteInput } from '../../components/ui/locations/LocationAutocompleteInput/LocationAutocompleteInput'
import { PageContainer } from '../../components/ui/common/PageContainer/PageContainer'
import { toDateOnly } from '../../utils/dateFormat'

const INITIAL_FORM = {
  title: '',
  brand: '',
  modelName: '',
  defaultPricePerDay: '',
  capacity: '',
  location: '',
  description: ''
}

const MAX_IMAGES = 8

export const CamperEditor = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const {
    loading: fetchLoadingPOSTOrPUT,
    error: fetchErrorPOSTOrPUT,
    executeFetch: fetchExecutePOSTOrPUT,
    setError: fetchSetErrorPOSTOrPUT
  } = useFetch(800, false)
  const {
    loading: fetchLoadingGET,
    error: fetchErrorGET,
    executeFetch: fetchExecuteGET
  } = useFetch(800, false)
  const {
    loading: fetchLoadingDELETE,
    error: fetchErrorDELETE,
    executeFetch: fetchExecuteDELETE,
    setError: fetchSetErrorDELETE
  } = useFetch(800, false)

  const { openSeasonalPricingsModal, openConfirmationModal } =
    useOverlayContext()
  const { user, token } = useAuthContext()

  const [formData, setFormData] = useState(INITIAL_FORM)
  const [locationMeta, setLocationMeta] = useState({
    cityName: '',
    province: '',
    coordinates: null
  })
  const [seasonalPricing, setSeasonalPricing] = useState([])

  const [images, setImages] = useState([])
  const [currentImgIndex, setCurrentImgIndex] = useState(0)
  const [previewImagesUrls, setPreviewImagesUrls] = useState([])

  const [fetchedCamper, setFetchedCamper] = useState({})

  const imagesInputRef = useRef(null)

  const { id } = useParams()
  const isEditMode = Boolean(id)
  const userIsAdmin = user?.role === 'admin'

  useEffect(() => {
    if (!isEditMode) return

    const loadCamperData = async () => {
      const response = await fetchExecuteGET(() => getCamper(id, token))
      const camper = response?.camper ?? response
      if (!camper) return

      if (camper.status === 'discontinued') {
        navigate(user ? `/users/${user._id}` : '/', { replace: true })
        return
      }

      setFetchedCamper(camper)

      setFormData({
        title: camper.title || '',
        brand: camper.brand || '',
        modelName: camper.modelName || '',
        defaultPricePerDay: camper.defaultPricePerDay || '',
        capacity: camper.capacity || '',
        location: camper.location || '',
        description: camper.description || ''
      })

      setSeasonalPricing(camper.seasonalPricing || [])
      setPreviewImagesUrls(camper.images || [])
      setLocationMeta({
        cityName: camper.location || '',
        province: camper.province || '',
        coordinates: camper.coordinates || null
      })
    }

    loadCamperData()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, isEditMode])

  const getInputProps = (inputKey) => {
    switch (inputKey) {
      case 'defaultPricePerDay':
        return { type: 'number', min: 1 }
      case 'capacity':
        return { type: 'number', min: 1, max: 10, step: 1 }
      default:
        return { type: 'text' }
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleImagesChange = (e) => {
    const selectedFiles = Array.from(e.target.files || [])
    if (selectedFiles.length === 0) return

    const existingUrls = previewImagesUrls.filter((u) => !u.startsWith('blob:'))
    const availableSlots = MAX_IMAGES - existingUrls.length - images.length
    if (availableSlots <= 0) return

    const filesToAdd = selectedFiles.slice(0, availableSlots)
    const updatedImages = [...images, ...filesToAdd]
    const newBlobUrls = updatedImages.map((file) => URL.createObjectURL(file))

    setImages(updatedImages)
    setPreviewImagesUrls([...existingUrls, ...newBlobUrls])

    e.target.value = ''
  }

  const handleDeleteImage = async () => {
    if (previewImagesUrls.length === 0) return

    const urlToDelete = previewImagesUrls[currentImgIndex]
    const isLocalBlob = urlToDelete?.startsWith('blob:')

    if (!isEditMode || isLocalBlob) {
      if (isLocalBlob) {
        URL.revokeObjectURL(urlToDelete)
      }

      const updatedUrls = previewImagesUrls.filter(
        (_, index) => index !== currentImgIndex
      )
      setPreviewImagesUrls(updatedUrls)

      if (isLocalBlob) {
        const blobIndex =
          previewImagesUrls
            .slice(0, currentImgIndex + 1)
            .filter((u) => u.startsWith('blob:')).length - 1

        if (blobIndex >= 0) {
          setImages((prev) => prev.filter((_, idx) => idx !== blobIndex))
        }
      }

      setCurrentImgIndex((prev) =>
        prev >= updatedUrls.length ? Math.max(0, updatedUrls.length - 1) : prev
      )
      return
    }

    const deleted = await fetchExecuteDELETE(() =>
      deleteCamperImageService(id, urlToDelete, token)
    )
    if (deleted) {
      const updatedUrls = previewImagesUrls.filter(
        (_, index) => index !== currentImgIndex
      )
      setPreviewImagesUrls(updatedUrls)
      setCurrentImgIndex((prev) =>
        prev >= updatedUrls.length ? Math.max(0, updatedUrls.length - 1) : prev
      )
    }
  }

  const handleImagesClick = () => {
    imagesInputRef.current?.click()
  }

  const handleAddSeason = (newSeason) => {
    setSeasonalPricing((prev) => [
      ...prev,
      {
        seasonName: newSeason.seasonName.trim(),
        startDate: toDateOnly(newSeason.startDate),
        endDate: toDateOnly(newSeason.endDate),
        seasonalPricePerDay: Number(newSeason.seasonalPricePerDay)
      }
    ])
  }

  const handleRemoveSeason = (indexToRemove) => {
    setSeasonalPricing((prev) =>
      prev.filter((_, index) => index !== indexToRemove)
    )
  }

  const handleLocationDataChange = ({
    inputValue,
    location,
    province,
    coordinates
  }) => {
    setFormData((prev) => ({ ...prev, location: inputValue }))
    setLocationMeta({
      cityName: location,
      province: province || '',
      coordinates
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    fetchSetErrorPOSTOrPUT(null)

    const payload = new FormData()
    Object.entries(formData).forEach(([key, value]) => {
      const valueToSend =
        key === 'location'
          ? (locationMeta.cityName || value || '').trim()
          : typeof value === 'string'
            ? value.trim()
            : value

      payload.append(key, valueToSend)
    })

    payload.append('seasonalPricing', JSON.stringify(seasonalPricing))

    images.forEach((file) => {
      payload.append('images', file)
    })

    if (locationMeta.province) {
      payload.append('province', locationMeta.province)
    }
    if (Array.isArray(locationMeta.coordinates)) {
      payload.append('coordinates', JSON.stringify(locationMeta.coordinates))
    }

    const result = await fetchExecutePOSTOrPUT(() =>
      isEditMode
        ? updateCamperService(id, payload, token)
        : createCamperService(payload, token)
    )

    if (result) {
      const camperId =
        id || result?._id || result?.camper?._id || result?.data?._id
      navigate(camperId ? `/campers/${camperId}` : '/')
    }
  }

  const handleDeleteCamper = async (e) => {
    e.preventDefault()

    openConfirmationModal({
      title: t('pages.camperEditor.form.deleteModal.title'),
      label: t('pages.camperEditor.form.deleteModal.label'),
      submitLabel: t('pages.camperEditor.form.deleteModal.submitLabel'),
      buttonVariant: 'delete',
      onConfirm: async () => {
        if (userIsAdmin) {
          const deleted = await fetchExecuteDELETE(() =>
            deleteCamperService(id, token)
          )

          if (deleted) {
            navigate(user ? `/users/${user._id}` : '/')
          }
          return
        }

        const discontinued = await updateCamperStatusService(
          fetchedCamper._id,
          { status: 'discontinued' },
          token
        )

        if (discontinued) {
          navigate(user ? `/users/${user._id}` : '/', { replace: true })
        }
      }
    })
  }

  if (fetchLoadingGET) return <Spinner />
  if (isEditMode && fetchedCamper?.status === 'discontinued') return null
  if (fetchErrorGET || fetchErrorDELETE) {
    return (
      <ErrorModal
        message={fetchErrorGET || fetchErrorDELETE}
        onRetry={() =>
          fetchErrorGET
            ? fetchExecuteGET(() => getCamper(id, token))
            : fetchSetErrorDELETE(null)
        }
      />
    )
  }

  return (
    <PageContainer>
      <S.CreateCamperForm onSubmit={handleSubmit}>
        <S.PreviewsContainer>
          <S.ImageSliderWrapper>
            <ItemsSlider
              style={{ position: 'relative' }}
              items={
                previewImagesUrls.length > 0
                  ? previewImagesUrls
                  : [defaultVanImg]
              }
              externalCurrentIndex={currentImgIndex}
              onIndexChange={setCurrentImgIndex}
            />
            <S.ImagesOptionsWrapper>
              {previewImagesUrls.length > 0 && (
                <S.DeleteImageBtn type='button' onClick={handleDeleteImage}>
                  <img src={binIcon} alt='Delete image icon' />
                </S.DeleteImageBtn>
              )}
              <p>
                {previewImagesUrls.length}/8{' '}
                <span>
                  {t('pages.camperEditor.form.imagesInputSliderSufix')}
                </span>
              </p>
            </S.ImagesOptionsWrapper>
            <S.FormField>
              <label htmlFor='images'>
                {t('pages.camperEditor.form.labels.images')}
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
                    ? t('pages.camperEditor.form.fakeInputBtn.full')
                    : previewImagesUrls.length > 0
                      ? t('pages.camperEditor.form.fakeInputBtn.some')
                      : t('pages.camperEditor.form.fakeInputBtn.empty')}
                </S.ImagesFakeInput>
                <p>{previewImagesUrls.length}/8</p>
              </S.FakeInputWrapper>
            </S.FormField>
          </S.ImageSliderWrapper>
          <S.PreviewValuesWrapper>
            {Object.entries(formData).map(([key, value]) => (
              <S.PreviewField key={key}>
                <p>{t(`pages.camperEditor.form.labels.${key}`)}</p>
                <span>{value || '—'}</span>
              </S.PreviewField>
            ))}
          </S.PreviewValuesWrapper>
        </S.PreviewsContainer>

        <S.InputsContainer>
          <S.Title>
            {isEditMode
              ? t('pages.camperEditor.title.edit')
              : t('pages.camperEditor.title.create')}
          </S.Title>
          {Object.entries(formData).map(([key, value]) => {
            return (
              <S.FormField key={key}>
                <label htmlFor={key}>
                  {t(`pages.camperEditor.form.labels.${key}`)}
                </label>
                {key === 'description' ? (
                  <textarea
                    id={key}
                    name={key}
                    value={value}
                    onChange={handleChange}
                    required
                    rows={4}
                    maxLength={700}
                  />
                ) : key === 'location' ? (
                  <LocationAutocompleteInput
                    id={key}
                    name={key}
                    value={value}
                    onLocationChange={handleLocationDataChange}
                    required
                  />
                ) : (
                  <input
                    id={key}
                    name={key}
                    value={value}
                    onChange={handleChange}
                    required
                    {...getInputProps(key)}
                  />
                )}
              </S.FormField>
            )
          })}

          <S.FormField>
            <label>
              {t('pages.camperEditor.form.labels.seasonalPricings')}
            </label>

            {seasonalPricing.length > 0 && (
              <S.SeasonsList>
                <p>
                  {t('pages.camperEditor.form.seasonalPricingsListLabel')} (
                  {seasonalPricing.length}):
                </p>
                <span>
                  {[
                    ...new Set(
                      seasonalPricing.map((season) => season.seasonName)
                    )
                  ].join(', ')}
                </span>
              </S.SeasonsList>
            )}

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
                ? t(
                    'pages.camperEditor.form.seasonalPricingsBtn.dynamicModifyPrefix'
                  )
                : t(
                    'pages.camperEditor.form.seasonalPricingsBtn.dynamicAddPrefix'
                  )}
              {t('pages.camperEditor.form.seasonalPricingsBtn.CTA')}
            </S.SeasonalPricingsBtn>
          </S.FormField>

          {fetchErrorPOSTOrPUT ? (
            <ErrorModal message={fetchErrorPOSTOrPUT} onRetry={handleSubmit} />
          ) : (
            <>
              <S.SubmitBtn
                type='submit'
                disabled={fetchLoadingPOSTOrPUT || fetchLoadingDELETE}
              >
                {fetchLoadingPOSTOrPUT
                  ? isEditMode
                    ? t('pages.camperEditor.form.submitBtn.edit.loading')
                    : t('pages.camperEditor.form.submitBtn.create.loading')
                  : isEditMode
                    ? t('pages.camperEditor.form.submitBtn.edit.changes')
                    : t('pages.camperEditor.form.submitBtn.create.submit')}
              </S.SubmitBtn>

              {isEditMode && (
                <S.DeleteBtn
                  variant='cancel'
                  type='button'
                  onClick={handleDeleteCamper}
                  disabled={fetchLoadingPOSTOrPUT || fetchLoadingDELETE}
                >
                  {fetchLoadingDELETE
                    ? t('pages.camperEditor.form.deleteBtn.loading')
                    : t('pages.camperEditor.form.deleteBtn.delete')}
                </S.DeleteBtn>
              )}
            </>
          )}
        </S.InputsContainer>
      </S.CreateCamperForm>
    </PageContainer>
  )
}
