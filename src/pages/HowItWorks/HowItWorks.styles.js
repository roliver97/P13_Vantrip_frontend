import styled from 'styled-components'
import { DefaultButton } from '../../components/ui/common/DefaultButton/DefaultButton'
import { device } from '../../styles/breakpoints'

export const StepsList = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: var(--space-m);
  gap: var(--space-l);
`

export const HowItWorksHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-s);
  color: var(--vantrip-lighter);
`

export const StepsGrid = styled.div`
  flex: 1;
  width: auto;
  align-self: center;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--space-m);

  ${device.laptop} {
    width: 1000px;
  }
`

export const StepCard = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: var(--space-m);
  gap: var(--space-xs);
  border-radius: var(--radius-s);

  &:nth-child(odd) {
    background-color: var(--vantrip-secondary);
    color: var(--vantrip-lighter);

    ${device.laptop} {
      align-self: start;
    }
  }

  &:nth-child(even) {
    background-color: var(--vantrip-light);
    color: var(--vantrip-primary);
    ${device.laptop} {
      align-self: end;
    }
  }
`

export const CtaBar = styled(DefaultButton)`
  background-color: var(--vantrip-secondary);
  color: var(--vantrip-lighter);
  text-align: center;

  &:visited,
  &:active {
    color: var(--vantrip-lighter);
  }

  &:hover {
    background-color: var(--vantrip-light);
    color: var(--vantrip-primary);
  }
`
