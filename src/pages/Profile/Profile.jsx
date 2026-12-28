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
import { CampersList } from '../../components/ui/campers/CampersList/CampersList'
import { useTranslation } from 'react-i18next'
import { InteractiveMap } from '../../components/ui/common/InteractiveMap/InteractiveMap'
import { CamperMapPopup } from '../../components/ui/campers/CamperMapPopup/CamperMapPopup'

export const Profile = () => {
  const { t } = useTranslation()
  const { id } = useParams()
  const lang = localStorage.getItem('vantrip_lang')
  const { user, isAuthLoading, token } = useAuthContext()
  const { data, loading, error, executeFetch } = useFetch()

  useEffect(() => {
    if (isAuthLoading || !id) return
    executeFetch(() => getUser(id, token))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, isAuthLoading])

  const isOwnProfile = Boolean(user?._id === id)
  const isAdmin = Boolean(user?.role === 'admin')
  const isOwnProfileOrAdmin = isOwnProfile || isAdmin
  const fetchedUser = data?.user ?? data
  const profileUser = fetchedUser || (isOwnProfile ? user : null)

  const postedCampers = profileUser?.postedCampers || []

  const postedTitle = isOwnProfile
    ? t('pages.profile.campersList.postedCampers.titleSelf')
    : lang === 'en'
      ? `${profileUser?.firstName}${t('pages.profile.campersList.postedCampers.title')}`
      : `${t('pages.profile.campersList.postedCampers.title')} ${profileUser?.firstName}`

  if (loading) return <Spinner />
  if (!profileUser && error) {
    return (
      <ErrorModal
        message={error}
        onRetry={() => executeFetch(() => getUser(id, token))}
      />
    )
  }

  return (
    <PageContainer>
      <S.ContentContainer>
        <UserDetails
          userToShow={profileUser}
          showEditButton={isOwnProfileOrAdmin}
        />

        <S.CampersDetails>
          <CampersList
            campers={postedCampers}
            title={postedTitle}
            emptyMessage={t(
              'pages.profile.campersList.postedCampers.emptyList'
            )}
            showEditButton={isOwnProfileOrAdmin}
            showFavoriteButton={!isOwnProfile}
            showStatus={isOwnProfile}
          />

          <S.MapWrapper>
            <InteractiveMap
              items={postedCampers}
              renderItemPopup={(groupedCampers) => (
                <CamperMapPopup campers={groupedCampers} />
              )}
            />
          </S.MapWrapper>
        </S.CampersDetails>
      </S.ContentContainer>
    </PageContainer>
  )
}
