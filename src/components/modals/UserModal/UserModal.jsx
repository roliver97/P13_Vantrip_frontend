import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuthContext } from '../../../hooks/useAuthContext'
import { useOverlayContext } from '../../../hooks/useOverlayContext'
import { ModalLayout } from '../../ui/common/ModalLayout/ModalLayout'

import myBookingsIcon from '../../../assets/icons/mybookings-icon-green.svg'
import postIcon from '../../../assets/icons/pencil-icon-green.svg'
import settingsIcon from '../../../assets/icons/settings-icon-green.svg'
import emptyHeartIcon from '../../../assets/icons/empty-heart-icon-green.svg'
import campersIcon from '../../../assets/icons/vantrip_logo_green.svg'
import * as S from './UserModal.styles'

export const UserModal = () => {
  const { activeOverlay, closeOverlay } = useOverlayContext()
  const { user, logout } = useAuthContext()
  const navigate = useNavigate()
  const { t } = useTranslation()

  const isOpen = activeOverlay === 'user'
  const userId = user?._id || user?.id
  const isAdmin = user?.role === 'admin'

  const handleProfileNav = () => {
    closeOverlay()

    if (userId) {
      navigate(`/users/${userId}`)
    }
  }

  const handleMyBookingsNav = () => {
    closeOverlay()
    navigate(`/bookings/me`)
  }

  const handleCreateNav = () => {
    closeOverlay()
    navigate(`/create`)
  }

  const handleFavoritesNav = () => {
    closeOverlay()
    navigate(`/favorites`)
  }

  const handleSettingsNav = () => {
    closeOverlay()
    if (userId) {
      navigate(`/settings/${userId}`)
    }
  }

  const handleCampersStatusNav = () => {
    closeOverlay()
    if (isAdmin) {
      navigate(`/campers-status`)
    }
  }

  const handleLogout = async () => {
    closeOverlay()
    await logout()
    navigate('/')
  }

  return (
    <ModalLayout
      isOpen={isOpen}
      onClose={closeOverlay}
      zIndex={1000}
      placement='x-end y-top'
    >
      <S.UserModalContent>
        {user?.username && (
          <S.UserHeader>
            <button type='button' onClick={handleProfileNav}>
              <img src={user.avatar} alt="User's avatar" />
              <p>@{user.username}</p>
            </button>
          </S.UserHeader>
        )}
        <S.MenuContainer onClick={(e) => e.stopPropagation()}>
          <S.MenuButton
            type='button'
            variant={'userDropdown'}
            onClick={handleMyBookingsNav}
          >
            <img src={myBookingsIcon} />
            <p>{t('common.modals.userDropdown.myBookings')}</p>
          </S.MenuButton>

          <S.MenuButton
            type='button'
            variant={'userDropdown'}
            onClick={handleCreateNav}
          >
            <img src={postIcon} />
            <p>{t('common.modals.userDropdown.create')}</p>
          </S.MenuButton>

          <S.MenuButton
            type='button'
            variant={'userDropdown'}
            onClick={handleFavoritesNav}
          >
            <img src={emptyHeartIcon} />
            <p>{t('common.modals.userDropdown.favorites')}</p>
          </S.MenuButton>

          <S.MenuButton
            type='button'
            variant={'userDropdown'}
            onClick={handleSettingsNav}
          >
            <img src={settingsIcon} />
            <p>{t('common.modals.userDropdown.settings')}</p>
          </S.MenuButton>
        </S.MenuContainer>

        {isAdmin && (
          <S.AdminButtonsWrapper>
            <S.MenuButton
              type='button'
              variant={'userDropdown'}
              onClick={handleCampersStatusNav}
            >
              <img src={campersIcon} />
              <p>{t('common.modals.userDropdown.campersStatus')}</p>
            </S.MenuButton>
          </S.AdminButtonsWrapper>
        )}

        <S.MenuButton
          type='button'
          variant={'cancel'}
          $variant={'logout'}
          onClick={handleLogout}
        >
          {t('common.modals.userDropdown.logout', 'Log out')}
        </S.MenuButton>
      </S.UserModalContent>
    </ModalLayout>
  )
}
