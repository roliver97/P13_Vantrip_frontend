import { useParams } from 'react-router-dom'
import { useAuthContext } from '../../hooks/useAuthContext'
import { PageContainer } from '../../components/ui/PageContainer/PageContainer'

export const Profile = () => {
  const { id } = useParams()
  const { user } = useAuthContext()

  const isOwnProfile = user?._id === id

  console.log(isOwnProfile)

  return <PageContainer></PageContainer>
}
