import { ImageSlider } from '../../../../../components/ui/common/ImageSlider/ImageSlider'
import * as S from './CamperListItem.styles'
import editIcon from '../../../../../assets/icons/edit-icon.svg'

export const CamperListItem = ({ camper, isFavoritesItem, isOwnProfile }) => {
  return (
    <S.ListVan>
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
        <S.VanOptionsWrapper>
          <S.VanInternalLink to={`/users/${camper.owner._id}`}>
            <S.VanOwnerAvatar
              src={camper.owner.avatar || ''}
              alt={`Camper's owner avatar`}
            />
          </S.VanInternalLink>
        </S.VanOptionsWrapper>
      )}

      {isOwnProfile && (
        <S.VanOptionsWrapper>
          <S.VanInternalLink to={`/edit/${camper._id}`}>
            <S.VanOptionsIcon src={editIcon} alt={`Edit icon`} />
          </S.VanInternalLink>
        </S.VanOptionsWrapper>
      )}
    </S.ListVan>
  )
}
