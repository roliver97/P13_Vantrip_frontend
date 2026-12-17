import { useTranslation } from 'react-i18next'
import * as S from './UserDetails.styles'
import { formatDate } from '../../../../utils/dateFormat'

export const UserDetails = ({ user }) => {
  const { t } = useTranslation()
  const lang = localStorage.getItem('vantrip_lang')
  const provincesList = [...new Set(user.postedCampers.map((c) => c.province))]

  return (
    <S.DetailsContainer>
      <S.HeaderDetails>
        <S.AvatarWrapper>
          <img src={user.avatar} alt='User Avatar' />
        </S.AvatarWrapper>
        <S.TitleWrapper>
          {user.firstName} {user.lastName}
        </S.TitleWrapper>
      </S.HeaderDetails>

      <S.ContentContainer>
        <S.InfoWrapper>
          <S.InfoField>
            {t('profile.userDetails.infoFields.campersCount')}
            <div>{user.postedCampers.length}</div>
          </S.InfoField>
          <S.InfoField>
            {t('profile.userDetails.infoFields.zones')}{' '}
            <S.ProvincesFieldList>
              {provincesList?.length > 0
                ? provincesList.map((province) => (
                    <p key={province}>{province}</p>
                  ))
                : '-'}
            </S.ProvincesFieldList>
          </S.InfoField>
          <S.InfoField>
            {t('profile.userDetails.infoFields.memberSince')}{' '}
            <div>
              <p>{formatDate(user.createdAt, lang)}</p>
            </div>
          </S.InfoField>
          <S.InfoField>
            {t('profile.userDetails.infoFields.profileBadge')}
            <div>
              <p>
                {user.postedCampers.length >= 1
                  ? 'Campers Owner'
                  : 'Vantrip User'}
              </p>

              {user?.role === 'admin' ? <span>Vantrip Admin</span> : ''}
            </div>
          </S.InfoField>
          <S.InfoField>
            {t('profile.userDetails.infoFields.contactLabel')} {user.firstName}:
            <div>
              <p>{user.email}</p>
            </div>
          </S.InfoField>
        </S.InfoWrapper>
      </S.ContentContainer>
    </S.DetailsContainer>
  )
}
