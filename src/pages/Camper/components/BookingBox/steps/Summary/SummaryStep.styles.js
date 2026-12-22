import styled from 'styled-components'
import { FlexContainer } from '../../../../../../components/ui/common/FlexContainer/FlexContainer'
import { DefaultButton } from '../../../../../../components/ui/common/DefaultButton/DefaultButton'

export const SummaryWrapper = styled(FlexContainer)`
  background-color: var(--vantrip-primary);
  flex: 1;
  border-radius: var(--radius-m);
  overflow: hidden;

  div {
    width: 100%;

    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    text-align: center;
    gap: var(--space-s);
    padding: var(--space-m);
    border-bottom: 1px solid var(--vantrip-white);
  }

  div:first-child {
    border-bottom: 3px solid var(--vantrip-white);
  }

  div:last-child {
    border-bottom: none;
  }
`

export const CamperTitle = styled.h4``

export const DetailsField = styled.div`
  flex: 1;
  flex-direction: column;

  p {
    display: flex;
    width: 100%;

    span {
      flex: 1;
      text-align: start;
      font-weight: 600;
    }
  }
`

export const PricesField = styled.div`
  flex-direction: column;

  background-color: var(--vantrip-dark);

  p {
    display: flex;
    width: 100%;
    font-size: 1rem;

    &:last-child {
      font-size: 1.5rem;
      justify-content: center;
      gap: var(--space-m);
    }

    span {
      flex: 1;
      text-align: start;
      font-weight: 600;
    }
  }
`

export const SuccessContainer = styled.div`
  background-color: color-mix(in srgb, var(--vantrip-darker) 50%, transparent);
  border-radius: var(--radius-m);
  display: flex;
  flex-direction: column;
  gap: var(--space-xl);
  flex: 1;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: var(--space-xl);
`

export const NoteSpan = styled.span`
  color: var(--vantrip-light);
`

export const BackHomeBtn = styled(DefaultButton)`
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.05);
  }

  &:active {
    transform: scale(0.95);
  }
`
