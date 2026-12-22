import { useEffect, useRef, useState } from 'react'
import { useOverlayContext } from '../../../hooks/useOverlayContext'
import { useLocation, useNavigate } from 'react-router-dom'
import { ScrollToTopByClick } from '../../../utils/ScrollToTop/ScrollToTopByClick/ScrollToTopByClick'
import { AuthModal } from '../../modals/AuthModal/AuthModal'
import { CalendarModal } from '../../modals/CalendarModal/CalendarModal'
import { LanguageModal } from '../../modals/LanguageModal/LanguageModal'
import { UserModal } from '../../modals/UserModal/UserModal'
import { Footer } from '../Footer/Footer'
import { Header } from '../Header/Header'
import * as S from './MainLayout.styles'
import { ImageLightboxModal } from '../../modals/ImageLightboxModal/ImageLightboxModal'
import { PasswordModal } from '../../modals/PasswordModal/PasswordModal'
import { SeasonalPricingsModal } from '../../modals/SeasonalPricingsModal/SeasonalPricingsModal'
import { InputModal } from '../../modals/InputModal/InputModal'
import { ConfirmationModal } from '../../modals/ConfirmationModal/ConfirmationModal'
import { useTranslation } from 'react-i18next'

export const MainLayout = ({ children }) => {
  const { activeOverlay, openAuthModal, openConfirmationModal } =
    useOverlayContext()
  const { t } = useTranslation()
  const [isScrolledDown, setIsScrolledDown] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolledDown(window.scrollY > 65) //65px
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const lastHandledKeyRef = useRef(null)

  useEffect(() => {
    if (lastHandledKeyRef.current === location.key) return

    lastHandledKeyRef.current = location.key
    const from = location.state?.from || '/'

    const openLogin = location.state?.openLogin
    const showRoleAlert = location.state?.showRoleAlert

    if (openLogin) {
      openConfirmationModal({
        label: t('protectedRoutes.defaultLabelsForModal.needToLogin'),
        onConfirm: () => {
          openAuthModal('login', {
            onLogin: () => navigate(from, { replace: true })
          })
        }
      })
    }

    if (showRoleAlert) {
      openConfirmationModal({
        title: t('protectedRoutes.titlesForModal.roleAlert'),
        label: t('protectedRoutes.labelsForModal.roleAlert'),
        variant: 'cancel',
        submitLabel: t('protectedRoutes.submitLabelsForModal.roleAlert')
      })
    }

    return
  }, [
    location.key,
    location.state?.openLogin,
    location.state?.showRoleAlert,
    location.state?.from,
    openConfirmationModal,
    openAuthModal,
    navigate,
    t
  ])

  return (
    <S.LayoutContainer>
      <S.VisibleLayout>
        <Header />
        <S.MainStyled>
          <ScrollToTopByClick isActive={isScrolledDown} />

          {children}
        </S.MainStyled>
      </S.VisibleLayout>
      <Footer />

      {activeOverlay === 'auth' && <AuthModal />}
      {activeOverlay === 'calendar' && <CalendarModal />}
      {activeOverlay === 'language' && <LanguageModal />}
      {activeOverlay === 'user' && <UserModal />}
      {activeOverlay === 'image' && <ImageLightboxModal />}
      {activeOverlay === 'password' && <PasswordModal />}
      {activeOverlay === 'seasonal' && <SeasonalPricingsModal />}
      {activeOverlay === 'input' && <InputModal />}
      {activeOverlay === 'confirmation' && <ConfirmationModal />}
    </S.LayoutContainer>
  )
}
