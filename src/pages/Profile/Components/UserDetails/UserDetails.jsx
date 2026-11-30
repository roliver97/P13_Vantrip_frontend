import * as S from './UserDetails.styles'

export const UserDetails = ({ user }) => {
  console.log(user)

  return <S.DetailsContainer>{user.firstName}</S.DetailsContainer>
}
