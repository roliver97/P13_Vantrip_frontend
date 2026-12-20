import { ItemsSlider } from '../../../../../components/ui/common/ItemsSlider/ItemsSlider'
import * as S from './CamperListItem.styles'
import personIcon from '../../../../../assets/icons/person_icon.svg'
import { VanOwnerLink } from '../../../common/VanOwnerLink/VanOwnerLink'

export const CamperListItem = ({
  camper,
  showOwnerAvatar = false,
  showEditButton = false,
  showFavoriteButton = false
}) => {
  return (
    <S.VanCard>
      <S.VanLink to={`/campers/${camper._id}`}>
        <S.VanImgWrapper>
          <ItemsSlider items={camper.images} />
        </S.VanImgWrapper>
        <S.VanContentWrapper>
          <div>
            <S.VanTitle>{camper.title}</S.VanTitle>
          </div>
          <div>
            <p>
              {camper.brand} - {camper.modelName}
            </p>
          </div>
          <div>
            <div>
              <p>{camper.capacity}</p>
              <img src={personIcon} alt='Capacity' />
            </div>
            -{' '}
            <div>
              <p>{camper.location}</p>
            </div>
          </div>
        </S.VanContentWrapper>
      </S.VanLink>

      {camper.owner &&
        (showFavoriteButton || showOwnerAvatar || showEditButton) && (
          <S.VanOptionsWrapper>
            {showFavoriteButton && (
              <S.VanFavoriteButton camperId={camper._id} />
            )}
            {showEditButton && (
              <S.VanEditButton linkTo={`/edit/${camper._id}`} />
            )}
            {showOwnerAvatar && <VanOwnerLink camper={camper} />}
          </S.VanOptionsWrapper>
        )}
    </S.VanCard>
  )
}
