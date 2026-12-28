import styled from 'styled-components'
import { device } from '../../styles/breakpoints'

export const PageContentContainer = styled.div`
  display: flex;
  gap: var(--space-s);
  padding: var(--space-s);
  width: 100%;

  flex-direction: column;

  ${device.tablet} {
    height: calc(100svh - 72px);
    flex-direction: row;
  }

  ${device.laptop} {
    padding: var(--space-m);
    gap: var(--space-m);
  }
`
