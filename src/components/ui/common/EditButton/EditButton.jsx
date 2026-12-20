import * as S from './EditButton.styles'
import editIcon from '../../../../assets/icons/pencil-icon.svg'

export const EditButton = ({ linkTo, className }) => {
  return (
    <S.EditButtonLink to={linkTo} className={className}>
      <img src={editIcon} alt='Edit icon' />
    </S.EditButtonLink>
  )
}
