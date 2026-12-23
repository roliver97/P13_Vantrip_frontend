import styled from 'styled-components'
import { device } from '../../styles/breakpoints'

export const PageContentContainer = styled.div`
  display: flex;
  gap: var(--space-m);
  padding: var(--space-m);
  width: 100%;
  flex-direction: column;
  height: calc(100svh - 72px);

  ${device.laptop} {
    flex-direction: row;
  }

  flex-direction: column;

  ${device.laptop} {
    flex-direction: row;
  }
`

export const MapWrapper = styled.div`
  width: 100%;
  height: 350px;
  flex-shrink: 0;
  flex: 1;

  ${device.laptop} {
    width: auto;
    height: 100%;
    position: sticky;
    top: 82px;
  }
`
