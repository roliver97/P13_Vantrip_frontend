import * as S from './VanCard.styles'
import { calculateVanPricing } from '../../../../../utils/priceCalculations'
import { ItemsSlider } from '../../../../../components/ui/common/ItemsSlider/ItemsSlider'
import { FavoriteButton } from '../../../../../components/ui/common/FavoriteButton/FavoriteButton'

import errorImg from '../../../../../assets/images/default_van_error_1.jpg'

export const VanCardItem = ({ van, filters, t }) => {
  const defaultImgErrorSrc = errorImg
  const images =
    van.images && van.images.length > 0 ? van.images : [defaultImgErrorSrc]

  const { searchTerm, checkInFilter, checkOutFilter } = filters

  const hasActiveDatesFilter = checkInFilter && checkOutFilter

  const { pricePerDay } = calculateVanPricing(
    van,
    checkInFilter,
    checkOutFilter
  )

  return (
    <S.VanCard>
      <FavoriteButton camperId={van._id} />
      <S.VanOwnerLink to={`/users/${van.owner._id}`}>
        <S.VanOwnerAvatar src={van.owner.avatar} alt='' />
      </S.VanOwnerLink>
      <S.VanCardLink
        key={van._id}
        to={`/campers/${van._id}`}
        state={{ filters }}
      >
        <ItemsSlider items={images} enableLightboxForImages={false} />
        <S.VanInfo>
          <h2>{van.title}</h2>
          <p>
            {van.brand} - {van.modelName}
          </p>
          <p>
            📍{van.location} <span>({van.province})</span>
          </p>

          {hasActiveDatesFilter ? (
            <S.TagsWrapper>
              <S.PriceTag>
                {pricePerDay.formatted}{' '}
                <span>{t('pages.home.campersGrid.vanCard.priceSuffix')}</span>
              </S.PriceTag>
              <S.AvailabilityTag>
                {t('pages.home.campersGrid.vanCard.availabilityMsg')}
              </S.AvailabilityTag>
            </S.TagsWrapper>
          ) : searchTerm ? (
            <S.AvailabilityTag $selectDatesTag={true}>
              {t('pages.home.campersGrid.vanCard.selectDatesMsg')}
            </S.AvailabilityTag>
          ) : (
            ''
          )}
        </S.VanInfo>
      </S.VanCardLink>
    </S.VanCard>
  )
}
