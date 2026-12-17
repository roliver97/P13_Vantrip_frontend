import styled from 'styled-components'
import { device } from '../../styles/breakpoints'

export const ContentContainer = styled.div`
  display: flex;
  gap: var(--space-m);
  padding: var(--space-m);
  width: 100%;
  min-height: 100%;

  flex-direction: column;

  ${device.laptop} {
    height: calc(100svh - 72px);
    flex-direction: row;
  }
`

export const CampersDetails = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--space-m);

  ${device.laptop} {
    flex-direction: row;
  }
`

export const MapWrapper = styled.div`
  width: 100%;
  height: 350px;
  flex-shrink: 0;

  ${device.tablet} {
    height: 420px;
  }

  ${device.laptop} {
    flex: 1;
    width: auto;
    height: 100%;
    position: sticky;
    top: 82px;
  }
`
