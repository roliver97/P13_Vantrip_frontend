import { ItemsSlider } from '../../../../../components/ui/common/ItemsSlider/ItemsSlider'
import * as S from './CamperListItem.styles'
import editIcon from '../../../../../assets/icons/pencil-icon.svg'
import personIcon from '../../../../../assets/icons/person_icon.svg'

export const CamperListItem = ({
  camper,
  showOwnerAvatar = false,
  showEditButton = false,
  showFavoriteButton = false
}) => {
  return (
    <>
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

        {camper.owner && (
          <S.VanOptionsWrapper>
            {showFavoriteButton && (
              <S.VanFavoriteButton camperId={camper._id} />
            )}
            <S.VanInternalLink to={`/users/${camper.owner._id}`}>
              {showOwnerAvatar && (
                <S.VanOwnerAvatar
                  src={camper.owner.avatar || ''}
                  alt="Camper's owner avatar"
                />
              )}
            </S.VanInternalLink>
          </S.VanOptionsWrapper>
        )}

        {showEditButton && (
          <S.VanOptionsWrapper>
            <S.VanInternalLink to={`/edit/${camper._id}`}>
              <S.VanOptionsIcon src={editIcon} alt='Edit icon' />
            </S.VanInternalLink>
          </S.VanOptionsWrapper>
        )}
      </S.VanLink>
    </>
  )
}
