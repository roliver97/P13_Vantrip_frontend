import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuthContext } from '../../../hooks/useAuthContext'
import { useOverlayContext } from '../../../hooks/useOverlayContext'
import { ModalLayout } from '../../ui/common/ModalLayout/ModalLayout'
import * as S from './UserModal.styles'

export const UserModal = () => {
  const { activeOverlay, closeOverlay } = useOverlayContext()
  const { user, logout } = useAuthContext()
  const navigate = useNavigate()
  const { t } = useTranslation()

  const isOpen = activeOverlay === 'user'
  const userId = user?._id || user?.id

  const handleProfileNav = () => {
    closeOverlay()

    if (userId) {
      navigate(`/users/${userId}`)
    }
  }

  const handleSettingsNav = () => {
    closeOverlay()
    if (userId) {
      navigate(`/settings/${userId}`)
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
      <>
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
            onClick={handleSettingsNav}
          >
            <img src='/src/assets/icons/settings-icon.svg' />
            {t('userDropdown.settings')}
          </S.MenuButton>
          <S.MenuButton type='button' variant={'cancel'} onClick={handleLogout}>
            {t('userDropdown.logout', 'Log out')}
          </S.MenuButton>
        </S.MenuContainer>
      </>
    </ModalLayout>
  )
}
