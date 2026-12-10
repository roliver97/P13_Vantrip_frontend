import styled from 'styled-components'
import { FlexContainer } from '../../common/FlexContainer/FlexContainer'
import { DefaultButton } from '../../common/DefaultButton/DefaultButton'

export const CalendarContentWrapper = styled(FlexContainer)`
  flex-direction: column;
  gap: var(--space-m);
  flex: 1;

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

export const CalendarSubtitle = styled.h3`
  font-size: 1.1rem;
  font-weight: 500;
  text-align: center;
`

export const ClearButton = styled(DefaultButton)`
  color: white
    ${({ $variant }) => {
      if ($variant === 'modal')
        return `
    color: var(--vantrip-gray);
    &:hover {
    text-decoration: underline;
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
