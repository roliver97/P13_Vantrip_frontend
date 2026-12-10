import styled from 'styled-components'
import { DefaultButton } from '../../../components/ui/common/DefaultButton/DefaultButton'
import { device } from '../../../styles/breakpoints'

export const ToTopBtn = styled(DefaultButton)`
  width: 40px;
  height: 40px;
  position: fixed;
  bottom: 10px;
  right: 10px;
  background-color: var(--vantrip-light);
  opacity: 80%;
  z-index: 1000000;
  padding: 5px;

  img {
    width: 100%;
    height: 100%;
  }

  ${device.tablet} {
    bottom: 20px;
    right: 20px;
    background-color: var(--vantrip-primary);
    opacity: 100%;
  }
`
