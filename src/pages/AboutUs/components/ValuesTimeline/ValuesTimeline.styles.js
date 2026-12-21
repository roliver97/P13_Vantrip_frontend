import styled, { keyframes } from 'styled-components'
import { device } from '../../../../styles/breakpoints'

const sweep = keyframes`
  0% {
    left: -30%;
    opacity: 0;
  }
  12% {
    opacity: 1;
  }
  88% {
    opacity: 1;
  }
  100% {
    left: 100%;
    opacity: 0;
  }
`

export const TimelineWrapper = styled.div`
  position: relative;
  min-height: 110px;
  display: flex;
  align-items: center;
  padding: 0;

  ${device.tablet} {
    padding: 0 var(--space-m);
  }
`

export const Track = styled.div`
  position: absolute;
  left: 29px;
  right: 29px;
  height: 3px;
  border-radius: 999px;
  background-color: color-mix(in srgb, var(--vantrip-white) 10%, transparent);
  overflow: hidden;
`

export const Pulse = styled.div`
  position: absolute;
  top: 0;
  left: -30%;
  width: 40%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent,
    var(--vantrip-light),
    transparent
  );
  animation: ${sweep} 2.2s ease-in-out infinite;
`

export const Nodes = styled.div`
  position: relative;
  z-index: 1;
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
`

export const Node = styled.div`
  width: 58px;
  height: 58px;
  border-radius: 50%;
  background-color: var(--vantrip-secondary);
  color: var(--vantrip-lighter);
  border: 2px solid color-mix(in srgb, var(--vantrip-light) 55%, transparent);
  display: grid;
  place-items: center;
  box-shadow: var(--vantrip-box-shadow-lighter);

  svg,
  img {
    width: 26px;
    height: 26px;
    object-fit: contain;
  }
`
