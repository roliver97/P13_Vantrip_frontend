import { useAuthContext } from '../../hooks/useAuthContext'
import { CampersList } from '../../components/ui/campers/CampersList/CampersList'
import { useTranslation } from 'react-i18next'
import { PageContainer } from '../../components/ui/common/PageContainer/PageContainer'
import * as S from './Favorites.styles'
import { InteractiveMap } from '../../components/ui/common/InteractiveMap/InteractiveMap'
import { CamperMapPopup } from '../../components/ui/campers/CamperMapPopup/CamperMapPopup'

export const Favorites = () => {
  const { t } = useTranslation()
  const { user } = useAuthContext()

  if (!user) return

  const favoritesCampers = user?.favorites || []

  console.log(user)

  return (
    <PageContainer>
      <S.ContentContainer>
        <CampersList
          campers={favoritesCampers}
          title={t('profile.campersList.favoriteCampers.title')}
          emptyMessage={t('profile.campersList.favoriteCampers.emptyList')}
          showOwnerAvatar={true}
        />

        <S.MapWrapper>
          <InteractiveMap
            items={favoritesCampers}
            renderItemPopup={(groupedCampers) => (
              <CamperMapPopup campers={groupedCampers} />
            )}
          />
        </S.MapWrapper>
      </S.ContentContainer>
    </PageContainer>
  )
}
