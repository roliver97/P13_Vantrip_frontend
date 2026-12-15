import styled from 'styled-components'
import {
  formFieldStyles,
  submitBtnStyles
} from '../../../styles/common/form.styles'

export const SeasonalPricingsForm = styled.form`
  width: 100%;

  display: flex;
  flex-direction: column;
  gap: var(--space-s);
`

export const FormField = styled.div`
  ${formFieldStyles}

  label, p {
    font-weight: 600;
  }
`

export const DateSelection = styled.span`
  font-weight: 600;
`

export const SubmitBtn = styled.button`
  ${submitBtnStyles}
`

export const SeasonsListContainer = styled.div`
  ${formFieldStyles}
`

export const SeasonsListContentWrapper = styled.div``

export const SeasonsList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
`

export const SeasonsListItem = styled.li`
  display: flex;
  gap: var(--space-3xl);
  flex: 1;

  button {
    width: 50px;
  }

  strong,
  span {
    flex: 1;
  }
`
