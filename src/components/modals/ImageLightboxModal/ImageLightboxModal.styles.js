import styled from 'styled-components'
import { ModalLayout } from '../../ui/ModalLayout/ModalLayout'

export const ImageModalLayout = styled(ModalLayout)`
  padding: 0;
  max-width: 50svw;
  max-height: 80svh;
  background-color: color-mix(in srgb, var(--vantrip-dark) 50%, transparent);
  overflow: hidden;

  button {
    color: var(--vantrip-white);
    background-color: color-mix(in srgb, var(--vantrip-dark) 50%, transparent);
    backdrop-filter: blur(4px);
    padding: 5px 10px;
    border-radius: 100%;

    &:hover {
      font-weight: 500;
      color: var(--vantrip-white);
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
