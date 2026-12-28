import { ItemsSlider } from '../../../../components/ui/common/ItemsSlider/ItemsSlider'
import * as S from './CamperDetails.styles'
import { calculateVanPricing } from '../../../../utils/priceCalculations'
import { useTranslation } from 'react-i18next'
import { useCamperContext } from '../../../../hooks/useCamperContext'
import { FavoriteButton } from '../../../../components/ui/common/FavoriteButton/FavoriteButton'
import editIcon from '../../../../assets/icons/pencil-icon.svg'
import personIcon from '../../../../assets/icons/person_icon.svg'
import errorImg from '../../../../assets/images/default_van_error_1.jpg'

export const CamperDetails = () => {
  const { t } = useTranslation()
  const { camper, bookingData, isOwnCamper } = useCamperContext()
  const defaultImgErrorSrc = errorImg

  if (!camper) return null

  const images =
    camper?.images && camper.images.length > 0
      ? camper.images
      : [defaultImgErrorSrc]

  const { pricePerDay, totalPrice, nights, hasWeeklyDiscount } =
    calculateVanPricing(camper, bookingData.startDate, bookingData.endDate)

  return (
    <S.DetailContainer>
      <S.DetailsHeader>
        <S.DetailsLink to={`/users/${camper.owner._id}`}>
          <S.OwnerAvatar src={camper.owner.avatar} alt='' />
        </S.DetailsLink>
        <FavoriteButton camperId={camper._id} />
        {isOwnCamper && (
          <S.DetailsLink $variant='edit' to={`/edit/${camper._id}`}>
            <S.EditIcon src={editIcon} alt='Edit camper icon link' />
          </S.DetailsLink>
        )}
        <ItemsSlider items={images} variant={'detail'}></ItemsSlider>
      </S.DetailsHeader>

      <S.DetailInfo>
        <S.InfoField $variant={'title'}>
          <h2>{camper.title}</h2>
        </S.InfoField>

        <S.InfoField $variant={'subtitle'}>
          <h4>
            <span>{camper.brand}</span> - <span>{camper.modelName}</span>
          </h4>
          |
          <S.CapacityWrapper>
            <img src={personIcon} alt='Person Icon' />{' '}
            <span>{camper.capacity}</span>
          </S.CapacityWrapper>
        </S.InfoField>

        <S.InfoField $variant={'info'}>
          <p>{camper.description}</p>
          <p>
            📍{camper.location} <span>({camper.province})</span>
          </p>
        </S.InfoField>

        <S.InfoField $variant={'price'}>
          <S.FieldContentContainer>
            <S.FieldTitlesWrapper>
              <p>{t('pages.camper.camperDetails.pricePerNight.title')}</p>
            </S.FieldTitlesWrapper>
            <S.FieldContentWrapper>
              <S.PricesSpan>
                {pricePerDay.formatted}
                {t('pages.camper.camperDetails.pricePerNight.sufix')}
              </S.PricesSpan>
            </S.FieldContentWrapper>
          </S.FieldContentContainer>
          <S.FieldContentContainer>
            <S.FieldTitlesWrapper>
              <p>{t('pages.camper.camperDetails.totalPrice')} </p>
              {hasWeeklyDiscount && (
                <span>
                  {t('pages.camper.camperDetails.discountAppliedSpan')}
                </span>
              )}
            </S.FieldTitlesWrapper>
            <S.FieldContentWrapper>
              <S.PricesSpan>
                {totalPrice.formatted}

                <S.NightsSpan>
                  {nights} {t('pages.camper.camperDetails.nightsCountSufix')}
                </S.NightsSpan>
              </S.PricesSpan>
            </S.FieldContentWrapper>
          </S.FieldContentContainer>
        </S.InfoField>
      </S.DetailInfo>
    </S.DetailContainer>
  )
}
