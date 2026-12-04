import { ImageSlider } from '../../../../../components/ui/ImageSlider/ImageSlider'
import * as S from './CamperListItem.styles'

export const CamperListItem = ({ camper, isFavoritesItem }) => {
  console.log(camper)

  return (
    <S.ListVan key={camper._id || camper.id}>
      <S.VanLink to={`/campers/${camper._id}`}>
        <S.VanImgWrapper>
          <ImageSlider images={camper.images} />
        </S.VanImgWrapper>
        <S.VanContentWrapper>
          <S.VanTitle>{camper.title}</S.VanTitle>
          <div>
            {camper.brand} - {camper.modelName} - {camper.capacity}{' '}
            <img src={'/src/assets/icons/person_icon.svg'} />
          </div>
          <div>{camper.location}</div>
        </S.VanContentWrapper>
      </S.VanLink>
      {isFavoritesItem && (
        <S.VanOwnerWrapper>
          <S.VanOwnerLink to={`/users/${camper.owner._id}`}>
            <S.VanOwnerAvatar
              src={camper.owner.avatar || ''}
              alt={`Camper's owner avatar`}
            />
          </S.VanOwnerLink>
        </S.VanOwnerWrapper>
      )}
    </S.ListVan>
  )
}
