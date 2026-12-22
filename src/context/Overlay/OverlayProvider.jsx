import { useState } from 'react'
import { OverlayContext } from './OverlayContext'

export const OverlayProvider = ({ children }) => {
  const [activeOverlay, setActiveOverlay] = useState(null)
  const [authModalTab, setAuthModalTab] = useState('login')
  const [overlayProps, setOverlayProps] = useState({})

  const openAuthModal = (tab = 'login', props = {}) => {
    setAuthModalTab(tab)
    setOverlayProps(props)
    setActiveOverlay('auth')
  }

  const openLanguageModal = () => {
    setActiveOverlay('language')
  }

  const openCalendarModal = (props = {}) => {
    setOverlayProps(props)
    setActiveOverlay('calendar')
  }

  const openUserModal = () => {
    setActiveOverlay('user')
  }

  const openImageModal = (props = {}) => {
    setOverlayProps(props)
    setActiveOverlay('image')
  }

  const openPasswordModal = () => {
    setActiveOverlay('password')
  }

  const openSeasonalPricingsModal = (props = {}) => {
    setOverlayProps(props)
    setActiveOverlay('seasonal')
  }

  const openInputModal = (props = {}) => {
    setOverlayProps(props)
    setActiveOverlay('input')
  }

  const openConfirmationModal = (props = {}) => {
    setOverlayProps(props)
    setActiveOverlay('confirmation')
  }

  const closeOverlay = () => {
    setActiveOverlay(null)
    setOverlayProps({})
  }

  return (
    <OverlayContext.Provider
      value={{
        activeOverlay,
        overlayProps,
        authModalTab,
        setAuthModalTab,
        openAuthModal,
        openLanguageModal,
        openCalendarModal,
        openUserModal,
        openImageModal,
        openPasswordModal,
        openSeasonalPricingsModal,
        openInputModal,
        openConfirmationModal,
        closeOverlay
      }}
    >
      {children}
    </OverlayContext.Provider>
  )
}
