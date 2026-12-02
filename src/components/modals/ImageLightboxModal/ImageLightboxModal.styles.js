import styled from 'styled-components'
import { ModalLayout } from '../../ui/ModalLayout/ModalLayout'

export const ImageModalLayout = styled(ModalLayout)`
  padding: 0;
  max-width: 50svw;
  max-height: 80svh;
  background-color: color-mix(in srgb, var(--vantrip-dark) 50%, transparent);
  overflow: hidden;
  box-shadow: var(--vantrip-box-shadow);

  > button {
    color: var(--vantrip-white);
    background-color: color-mix(
      in srgb,
      var(--vantrip-secondary) 60%,
      transparent
    );
    backdrop-filter: blur(4px);
    padding: 5px 10px;
    border-radius: 100%;
    box-shadow: var(--vantrip-box-shadow-lighter);

    &:hover {
      color: var(--vantrip-white);
      background-color: color-mix(
        in srgb,
        var(--vantrip-light) 50%,
        transparent
      );
      transform: scale(1.03);
      font-weight: 700;
    }

    &:active {
      transform: scale(0.95);
    }
  }
`

export const ImagesWrapper = styled.div`
  display: flex;
  flex: 1;
  border-radius: var(--radius-m);
  overflow: hidden;
  flex-direction: row;

  img {
    width: 100%;
    object-fit: cover;
  }
`

export const LightBoxBtn = styled.button`
  color: var(--vantrip-white);
  background-color: color-mix(
    in srgb,
    var(--vantrip-secondary) 60%,
    transparent
  );
  border: none;
  position: absolute;
  width: 40px;
  padding: 10px 15px;
  top: 50%;
  font-size: 1.9rem;
  transition: transform 0.1s ease;
  box-shadow: var(--vantrip-box-shadow-lighter);

  ${({ $variant }) => ($variant === 'prev' ? 'left: 10px;' : 'right: 10px;')}

  &:hover {
    background-color: color-mix(in srgb, var(--vantrip-light) 50%, transparent);
    transform: scale(1.03);
    font-weight: 700;
  }

  &:active {
    transform: scale(0.95);
  }
`
