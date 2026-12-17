import { useTranslation } from 'react-i18next'
import * as S from './CampersList.styles'
import { CamperListItem } from './CamperListItem/CamperListItem'
import { InteractiveMap } from '../../../../components/ui/common/InteractiveMap/InteractiveMap'
import { CamperMapPopup } from '../../../../components/ui/campers/CamperMapPopup/CamperMapPopup'

export const CampersList = ({ user, isOwnProfile }) => {
  const { t } = useTranslation()
  const lang = localStorage.getItem('vantrip_lang')

  const postedCampers = user?.postedCampers || []
  const favoritesCampers = user?.favorites || []

  const postedCampersList = postedCampers.map((camper) => {
    return (
      <CamperListItem
        camper={camper}
        key={camper._id || camper.id}
        isOwnProfile={isOwnProfile}
      />
    )
  })

  const favoritesCampersList = favoritesCampers.map((camper) => {
    return (
      <CamperListItem
        camper={camper}
        key={camper._id || camper.id}
        isFavoritesItem={true}
      />
    )
  })

  return (
    <S.CampersContainer>
      <S.CampersList>
        <S.ListTitle>
          {isOwnProfile
            ? t('profile.campersList.postedCampers.titleSelf')
            : lang === 'en'
              ? `${user?.firstName}${t('profile.campersList.postedCampers.title')}`
              : `${t('profile.campersList.postedCampers.title')} ${user?.firstName}`}
        </S.ListTitle>
        <S.ListContent>
          {postedCampersList.length > 0 ? (
            postedCampersList
          ) : (
            <p
              style={{
                flex: '1',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              {t('profile.campersList.postedCampers.emptyList')}
            </p>
          )}
          {postedCampers.length > 0 && (
            <InteractiveMap
              items={postedCampers}
              renderItemPopup={(postedCampers) => (
                <CamperMapPopup campers={postedCampers} />
              )}
            />
          )}
        </S.ListContent>
      </S.CampersList>

      {isOwnProfile && (
        <S.CampersList>
          <S.ListTitle>
            {t('profile.campersList.favoriteCampers.title')}
          </S.ListTitle>
          <S.ListContent>
            {favoritesCampersList.length > 0 ? (
              favoritesCampersList
            ) : (
              <p>{t('profile.campersList.favoriteCampers.emptyList')}</p>
            )}
          </S.ListContent>
        </S.CampersList>
      )}
    </S.CampersContainer>
  )
}
