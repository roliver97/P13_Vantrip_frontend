import * as S from './VanOwnerLink.styles'

export const VanOwnerLink = ({ camper }) => {
  return (
    <S.VanOwnerLink to={`/users/${camper.owner._id}`}>
      <S.VanOwnerAvatar
        src={camper.owner.avatar || ''}
        alt="Camper's owner avatar"
      />
    </S.VanOwnerLink>
  )
}
