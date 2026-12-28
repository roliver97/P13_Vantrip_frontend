import { useAuthContext } from '../../hooks/useAuthContext'
import { CampersList } from '../../components/ui/campers/CampersList/CampersList'
import { useTranslation } from 'react-i18next'
import { PageContainer } from '../../components/ui/common/PageContainer/PageContainer'
import * as S from './Favorites.styles'
import { InteractiveMap } from '../../components/ui/common/InteractiveMap/InteractiveMap'
import { CamperMapPopup } from '../../components/ui/campers/CamperMapPopup/CamperMapPopup'
import { ErrorModal } from '../../components/ui/common/ErrorModal/ErrorModal'
import { useNavigate } from 'react-router-dom'

export const Favorites = () => {
  const { t } = useTranslation()
  const { user } = useAuthContext()
  const navigate = useNavigate()

  if (!user) return <ErrorModal onRetry={() => navigate(`/`)} />

  const favoritesCampers = user?.favorites || []

  return (
    <PageContainer>
      <S.PageContentContainer>
        <CampersList
          campers={favoritesCampers}
          title={t('pages.profile.campersList.favoriteCampers.title')}
          emptyMessage={t(
            'pages.profile.campersList.favoriteCampers.emptyList'
          )}
          showOwnerAvatar={true}
          showFavoriteButton={true}
        />

        <S.MapWrapper>
          <InteractiveMap
            items={favoritesCampers}
            renderItemPopup={(groupedCampers) => (
              <CamperMapPopup campers={groupedCampers} />
            )}
          />
        </S.MapWrapper>
      </S.PageContentContainer>
    </PageContainer>
  )
}
