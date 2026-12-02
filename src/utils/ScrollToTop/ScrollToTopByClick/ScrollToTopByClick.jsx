import { useOverlayContext } from '../../../hooks/useOverlayContext'
import * as S from './ScrollToTopByClick.styles'

export const ScrollToTopByClick = ({ isActive }) => {
  const { closeOverlay } = useOverlayContext()
  if (!isActive) return null

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    closeOverlay()
  }

  return (
    <S.ToTopBtn type='button' aria-label='Scroll to top' onClick={handleClick}>
      <img src='/src/assets/icons/backtotop.png' alt='Back to the top icon' />
    </S.ToTopBtn>
  )
}
