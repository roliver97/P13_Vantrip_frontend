import { useTranslation } from 'react-i18next'
import * as S from './CampersList.styles'

export const CampersList = ({ user, isOwnProfile }) => {
  const { t } = useTranslation()
  const lang = localStorage.getItem('vantrip_lang')

  console.log(lang)

  const postedCampersList = (user?.postedCampers || []).map((camper) => {
    const camperImageSrc =
      camper.image ||
      camper.images?.[0] ||
      './src/assets/images/default_van_error_1.jpg'

    return (
      <S.ListVan key={camper._id || camper.id}>
        <S.VanImgWrapper>
          <S.VanImg src={camperImageSrc} alt={camper.title || 'Camper'} />
        </S.VanImgWrapper>
        <S.VanContentWrapper>
          <S.VanTitle>{camper.title}</S.VanTitle>
          <div>{camper.title}</div>
          <div>{camper.title}</div>
          <div>{camper.title}</div>
        </S.VanContentWrapper>
      </S.ListVan>
    )
  })

  return (
    <S.CampersContainer>
      <S.CampersList>
        <h4>
          {isOwnProfile
            ? t('profile.campersList.postedCampers.titleSelf')
            : lang === 'en'
              ? `${user?.firstName}${t('profile.campersList.postedCampers.title')}`
              : `${t('profile.campersList.postedCampers.title')} ${user?.firstName}`}
        </h4>
        {postedCampersList}
      </S.CampersList>

      {isOwnProfile && (
        <S.CampersList>
          <h4>{t('profile.campersList.favoriteCampers.title')}</h4>
          {postedCampersList}
        </S.CampersList>
      )}
    </S.CampersContainer>
  )
}
