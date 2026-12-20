import styled, { css } from 'styled-components'
import { device } from '../../styles/breakpoints'

export const PageContentContainer = styled.div`
  display: flex;
  gap: var(--space-m);
  padding: var(--space-m);
  width: 100%;
  min-height: 100%;
  flex-direction: column;
  height: calc(100svh - 72px);
  overflow-y: auto;

  ${device.laptop} {
    height: calc(100svh - 72px);
    flex-direction: row;
  }
`

export const InfoWrapper = styled.div`
  flex: 1;

  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--space-m);
  background: var(--vantrip-secondary);
  border-radius: var(--radius-m);
`

export const InfoContent = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  flex: 1;
`

export const InfoField = styled.div`
  width: 100%;
  flex: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;

  span {
    font-weight: 600;
    color: var(--vantrip-light);
  }

  strong {
    color: var(--vantrip-lighter);
  }

  ${({ $variant }) =>
    $variant === 'emptyMsg' &&
    css`
      justify-content: center;

      strong {
        font-weight: 500;
        text-align: center;
        color: var(--vantrip-light);
      }
    `}
`

export const MapWrapper = styled.div`
  width: 100%;
  flex: 1;
  min-height: 350px;
  flex-shrink: 0;

  ${device.tablet} {
    height: 420px;
  }

  ${device.laptop} {
    flex: 2;
    width: auto;
    height: 100%;
    position: sticky;
    top: 82px;
  }

  ${device.desktop} {
    flex: 4;
  }
`
