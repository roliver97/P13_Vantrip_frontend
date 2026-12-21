import styled from 'styled-components'
import { DefaultButton } from '../../components/ui/common/DefaultButton/DefaultButton'
import { device } from '../../styles/breakpoints'

export const ValuesList = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: var(--space-m);
  gap: var(--space-l);

  ${device.tablet} {
    padding: var(--space-m) var(--space-3xl);
  }
`

export const AboutHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-s);
  color: var(--vantrip-lighter);
`

export const MissionCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
  padding: var(--space-l);
  border-radius: var(--radius-m);
  background-color: var(--vantrip-secondary);
  color: var(--vantrip-lighter);
`

export const ValuesGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-m);
  flex: 1;

  ${device.tablet} {
    grid-template-columns: repeat(3, 1fr);
  }
`

export const ValueCard = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: var(--space-m);
  padding: var(--space-m);
  border-radius: var(--radius-m);
  background-color: var(--vantrip-light);
  color: var(--vantrip-primary);
`

export const CtaBar = styled(DefaultButton)`
  background: none;
  color: var(--vantrip-secondary);
  text-align: center;
  max-width: 300px;
  align-self: center;

  &:visited,
  &:active {
    color: var(--vantrip-secondary);
  }

  &:hover {
    background-color: var(--vantrip-light);
    color: var(--vantrip-dark);
  }
`
