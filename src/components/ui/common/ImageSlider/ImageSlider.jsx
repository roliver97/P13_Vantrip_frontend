import { useState } from 'react'
import * as S from './ImageSlider.styles'
import { useOverlayContext } from '../../../../hooks/useOverlayContext'

export const ImageSlider = ({
  images,
  variant,
  enableLightbox = true,
  externalCurrentIndex,
  onIndexChange
}) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const { openImageModal } = useOverlayContext()

  const activeIndex = externalCurrentIndex ?? currentIndex
  const setActiveIndex = onIndexChange ?? setCurrentIndex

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

  const handleImageClick = (e) => {
    if (!enableLightbox || images.length === 0) return
    e.preventDefault()
    e.stopPropagation()

    openImageModal({
      images,
      currentIndex: activeIndex,
      setCurrentIndex: setActiveIndex
    })
  }

  if (!images) return

  return (
    <S.VanImagesWrapper $variant={variant}>
      <S.SliderTrack $translateIndex={activeIndex}>
        {images.map((img, index) => (
          <S.VanImg
            key={index}
            $image={img}
            onClick={(e) => handleImageClick(e, index)}
            style={enableLightbox ? { cursor: 'zoom-in' } : undefined}
          />
        ))}
      </S.SliderTrack>

      {images.length > 1 && (
        <>
          <S.SliderButton
            variant={'slider'}
            $direction='prev'
            onClick={handlePrevImage}
          >
            ‹
          </S.SliderButton>
          <S.SliderButton
            variant={'slider'}
            $direction='next'
            onClick={handleNextImage}
          >
            ›
          </S.SliderButton>
        </>
      )}
    </S.VanImagesWrapper>
  )
}
