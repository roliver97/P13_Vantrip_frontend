import { useParams } from 'react-router-dom'
import { useAuthContext } from '../../hooks/useAuthContext'
import { PageContainer } from '../../components/ui/common/PageContainer/PageContainer'
import { useFetch } from '../../hooks/useFetch'
import { useEffect } from 'react'
import { getUser } from '../../services/users/usersService'
import { Spinner } from '../../components/ui/common/Spinner/Spinner'
import { ErrorModal } from '../../components/ui/common/ErrorModal/ErrorModal'
import { UserDetails } from './Components/UserDetails/UserDetails'
import * as S from './Profile.styles'
import { CampersList } from './Components/CampersList/CampersList'

export const Profile = () => {
  const { id } = useParams()
  const { user, isAuthLoading } = useAuthContext()
  const { data, loading, error, executeFetch } = useFetch()

  const isOwnProfile = Boolean(user?._id === id)

  useEffect(() => {
    if (isAuthLoading) return
    if (!isOwnProfile) {
      executeFetch(() => getUser(id))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, isOwnProfile, isAuthLoading])

  if (!isOwnProfile && (loading || !data)) return <Spinner />
  if (!isOwnProfile && error) {
    return (
      <ErrorModal
        message={error}
        onRetry={() => executeFetch(() => getUser(id))}
      />
    )
  }

  const profileUser = isOwnProfile ? user : (data?.user ?? data)
  return (
    <PageContainer>
      <S.ContentContainer>
        <UserDetails user={profileUser} />
        <CampersList user={profileUser} isOwnProfile={isOwnProfile} />
      </S.ContentContainer>
    </PageContainer>
  )
}
