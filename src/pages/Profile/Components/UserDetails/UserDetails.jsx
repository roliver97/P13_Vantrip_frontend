import { useTranslation } from 'react-i18next'
import * as S from './UserDetails.styles'
import { formatDate } from '../../../../utils/dateFormat'
import { EditButton } from '../../../../components/ui/common/EditButton/EditButton'

export const UserDetails = ({ userToShow, showEditButton = false }) => {
  const { t } = useTranslation()
  const lang = localStorage.getItem('vantrip_lang')
  const provincesList = [
    ...new Set(userToShow.postedCampers.map((c) => c.province))
  ]

  return (
    <S.DetailsContainer>
      <S.HeaderDetails>
        <S.AvatarWrapper>
          {showEditButton && (
            <EditButton linkTo={`/settings/${userToShow._id}`} />
          )}
          <img src={userToShow.avatar} alt='User Avatar' />
        </S.AvatarWrapper>
        <S.TitleWrapper>
          {userToShow.firstName} {userToShow.lastName}
        </S.TitleWrapper>
      </S.HeaderDetails>

      <S.ContentContainer>
        <S.InfoWrapper>
          <S.InfoField>
            {t('pages.profile.userDetails.infoFields.campersCount')}
            <div>{userToShow.postedCampers.length}</div>
          </S.InfoField>
          <S.InfoField>
            {t('pages.profile.userDetails.infoFields.zones')}{' '}
            <S.ProvincesFieldList>
              {provincesList?.length > 0
                ? provincesList.map((province) => (
                    <p key={province}>{province}</p>
                  ))
                : '-'}
            </S.ProvincesFieldList>
          </S.InfoField>
          <S.InfoField>
            {t('pages.profile.userDetails.infoFields.memberSince')}{' '}
            <div>
              <p>{formatDate(userToShow.createdAt, lang)}</p>
            </div>
          </S.InfoField>
          <S.InfoField>
            {t('pages.profile.userDetails.infoFields.profileBadge')}
            <div>
              <p>
                {userToShow.postedCampers.length >= 1
                  ? 'Campers Owner'
                  : 'Vantrip User'}
              </p>

              {userToShow?.role === 'admin' ? <span>Vantrip Admin</span> : ''}
            </div>
          </S.InfoField>
          <S.InfoField>
            {t('pages.profile.userDetails.infoFields.contactLabel')}{' '}
            {userToShow.firstName}:
            <div>
              <p>{userToShow.email}</p>
            </div>
          </S.InfoField>
        </S.InfoWrapper>
      </S.ContentContainer>
    </S.DetailsContainer>
  )
}
