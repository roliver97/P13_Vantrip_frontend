import { useEffect, useState } from 'react'
import { useOverlayContext } from '../../../hooks/useOverlayContext'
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

export const MainLayout = ({ children }) => {
  const { activeOverlay } = useOverlayContext()
  const [isScrolledDown, setIsScrolledDown] = useState(false)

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
