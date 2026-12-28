import styled, { keyframes } from 'styled-components'
import { device } from '../../../../styles/breakpoints'

export const GridSection = styled.section`
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;

  padding: var(--space-xxl) 0;
  padding-top: 150px;
  min-height: calc(100svh - 62px);
  scroll-margin-top: 82px;

  ${device.laptop} {
    scroll-margin-top: 92px;
    padding-top: 40px;
  }
`

const fadeIn = keyframes`
  0% {
    opacity: 0;
    transform: translateY(10px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
`

export const Grid = styled.div`
  display: grid;
  width: 90%;
  margin: 0 auto;
  padding: var(--space-m) 0;
  gap: var(--space-s);
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));

  animation: ${fadeIn} 0.4s ease-out forwards;

  ${device.tablet} {
    width: 80%;
    gap: var(--space-l);
  }
`

export const GridErrorSpan = styled.span`
  font-weight: 600;
`
