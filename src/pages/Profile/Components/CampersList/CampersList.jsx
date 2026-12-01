import { useTranslation } from 'react-i18next'
import * as S from './CampersList.styles'
import { CamperListItem } from './CamperListItem/CamperListItem'

export const CampersList = ({ user, isOwnProfile }) => {
  const { t } = useTranslation()
  const lang = localStorage.getItem('vantrip_lang')

  const postedCampersList = (user?.postedCampers || []).map((camper) => {
    const camperImageSrc =
      camper.image ||
      camper.images?.[0] ||
      './src/assets/images/default_van_error_1.jpg'

    return <CamperListItem camper={camper} camperImageSrc={camperImageSrc} />
  })

  const favoritesCampersList = (user?.favorites || []).map((camper) => {
    const camperImageSrc =
      camper.image ||
      camper.images?.[0] ||
      './src/assets/images/default_van_error_1.jpg'

    return <CamperListItem camper={camper} camperImageSrc={camperImageSrc} />
  })

  return (
    <S.CampersContainer>
      <S.CampersListWrapper>
        <h4>
          {isOwnProfile
            ? t('profile.campersList.postedCampers.titleSelf')
            : lang === 'en'
              ? `${user?.firstName}${t('profile.campersList.postedCampers.title')}`
              : `${t('profile.campersList.postedCampers.title')} ${user?.firstName}`}
        </h4>
        <S.CampersList>
          {postedCampersList.length > 1 ? (
            postedCampersList
          ) : (
            <p>{t('profile.campersList.postedCampers.emptyList')}</p>
          )}
        </S.CampersList>
      </S.CampersListWrapper>

      {isOwnProfile && (
        <S.CampersListWrapper>
          <h4>{t('profile.campersList.favoriteCampers.title')}</h4>
          <S.CampersList>
            {favoritesCampersList.length > 1 ? (
              favoritesCampersList
            ) : (
              <p>{t('profile.campersList.favoriteCampers.emptyList')}</p>
            )}
          </S.CampersList>
        </S.CampersListWrapper>
      )}
    </S.CampersContainer>
  )
}
