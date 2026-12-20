import styled, { css } from 'styled-components'
import { DefaultButton } from '../DefaultButton/DefaultButton'

export const ItemsWrapper = styled.div`
  display: flex;
  width: 100%;

  position: relative;
  align-items: center;
  overflow: hidden;
  box-shadow: var(--vantrip-box-shadow-lighter);

  ${({ $variant, $isImages = true }) => {
    if ($isImages) {
      return css`
        aspect-ratio: ${$variant === 'detail' ? '16 / 10' : '16 / 9'};
      `
    }

    if ($variant === 'campersMapPopup') {
      return css`
        width: 250px;
      `
    }
  }}
`

export const SliderTrack = styled.div`
  display: flex;
  width: 100%;
  height: 100%;
  transition: transform 0.3s ease-in-out;
  transform: translateX(${(props) => props.$translateIndex * -100}%);
`

export const ItemImage = styled.div`
  min-width: 100%;
  height: 100%;
  width: 100%;
  flex-shrink: 0;
  background-image: url(${(props) => props.$image});
  background-size: cover;
  background-position: center;
`

export const Item = styled.div`
  min-width: 100%;
  height: 100%;
  width: 100%;
  flex-shrink: 0;
`

export const SliderButton = styled(DefaultButton)`
  position: absolute;

  ${({ $variant }) =>
    $variant === 'campersMapPopup' &&
    css`
      top: 30px;
    `}

  ${({ $direction }) =>
    $direction === 'prev' &&
    css`
      left: 5px;
    `}

  ${({ $direction }) =>
    $direction === 'next' &&
    css`
      right: 5px;
    `}
`
