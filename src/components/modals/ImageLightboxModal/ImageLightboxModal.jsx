import { useState } from 'react'
import { useOverlayContext } from '../../../hooks/useOverlayContext'

import * as S from './ImageLightboxModal.styles'

export const ImageLightboxModal = () => {
  const { activeOverlay, overlayProps, closeOverlay } = useOverlayContext()
  const { images = [], currentIndex = 0 } = overlayProps
  const isOpen = activeOverlay === 'image'

  const [activeIndex, setActiveIndex] = useState(currentIndex)

  if (images.length === 0) return null

  const handlePrevImage = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
  }

  const handleNextImage = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
  }

  return (
    <S.ImageModalLayout isOpen={isOpen} onClose={closeOverlay}>
      <S.ImagesWrapper onClick={(e) => e.stopPropagation()}>
        {images.length > 1 && (
          <S.LightBoxBtn onClick={handlePrevImage} $variant={'prev'}>
            ‹
          </S.LightBoxBtn>
        )}
        <img
          src={images[activeIndex]}
          alt={`Camper ${activeIndex + 1} de ${images.length}`}
        />
        {images.length > 1 && (
          <S.LightBoxBtn onClick={handleNextImage}>›</S.LightBoxBtn>
        )}
      </S.ImagesWrapper>
    </S.ImageModalLayout>
  )
}
