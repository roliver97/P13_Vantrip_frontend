import styled from 'styled-components'
import { FlexContainer } from '../FlexContainer/FlexContainer'
import { DefaultButton } from '../DefaultButton/DefaultButton'

export const CalendarContentWrapper = styled(FlexContainer)`
  flex-direction: column;
  gap: var(--space-m);
  flex: 1;

  ${({ $disabled }) =>
    $disabled &&
    `
    opacity: 0.7;
    cursor:not-allowed;
    
    .rdrCalendarWrapper {
      pointer-events: none;
    }
  `}

  .rdrCalendarWrapper {
    flex: 1;
    border-radius: var(--radius-m);
    width: 100%;
    overflow: hidden;
  }

  .rdrMonths {
    gap: var(--space-m);
    align-items: center;
    justify-content: center;
    height: 100%;
  }

  .rdrMonth {
    width: 100%;
    height: 100%;
  }

  .rdrDayDisabled {
    background-color: color-mix(in srgb, var(--vantrip-dark) 10%, transparent);
  }
`

export const CalendarTitle = styled.h3`
  font-size: 1.1rem;
  font-weight: 500;
  text-align: center;
`

export const ClearButton = styled(DefaultButton)`
  color: white;

  ${({ $variant }) => {
    if ($variant === 'modal')
      return `
    color: var(--vantrip-gray);
    &:hover {
    font-weight: 400;
  }
`
    if ($variant === 'seasonal')
      return `
    color: var(--vantrip-primary);
       &:hover {
    font-weight: 400;
  }
`
  }};
`

export const ButtonsContainer = styled(FlexContainer)`
  width: 100%;
  flex-direction: row;
  justify-content: space-evenly;
`
