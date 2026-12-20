import { useState } from 'react'
import * as S from './ItemsSlider.styles'
import { useOverlayContext } from '../../../../hooks/useOverlayContext'

export const ItemsSlider = ({
  items,
  variant,
  itemsAreImages = true,
  enableLightboxForImages = true,
  externalCurrentIndex,
  onIndexChange,
  renderItem
}) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const { openImageModal } = useOverlayContext()

  const activeIndex = externalCurrentIndex ?? currentIndex
  const setActiveIndex = onIndexChange ?? setCurrentIndex

  if (!items?.length) return null

  const handlePrevItem = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setActiveIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1))
  }

  const handleNextItem = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setActiveIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1))
  }

  const handleItemClick = (e) => {
    if (!itemsAreImages || !enableLightboxForImages) return
    e.preventDefault()
    e.stopPropagation()

    openImageModal({
      images: items,
      currentIndex: activeIndex,
      setCurrentIndex: setActiveIndex
    })
  }

  return (
    <S.ItemsWrapper $variant={variant} $isImages={itemsAreImages}>
      <S.SliderTrack $translateIndex={activeIndex}>
        {items.map((item, index) =>
          itemsAreImages ? (
            <S.ItemImage
              key={index}
              $image={item}
              onClick={(e) => handleItemClick(e, index)}
              style={
                enableLightboxForImages ? { cursor: 'zoom-in' } : undefined
              }
            />
          ) : (
            <S.Item key={index}>
              {renderItem ? renderItem(item, index) : null}
            </S.Item>
          )
        )}
      </S.SliderTrack>

      {items.length > 1 && (
        <>
          <S.SliderButton
            variant={'slider'}
            $variant={variant}
            $direction='prev'
            onClick={handlePrevItem}
          >
            ‹
          </S.SliderButton>
          <S.SliderButton
            variant={'slider'}
            $variant={variant}
            $direction='next'
            onClick={handleNextItem}
          >
            ›
          </S.SliderButton>
        </>
      )}
    </S.ItemsWrapper>
  )
}
