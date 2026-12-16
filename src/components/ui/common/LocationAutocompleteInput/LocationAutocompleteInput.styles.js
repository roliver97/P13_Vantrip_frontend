import styled from 'styled-components'
import {
  actionButtonStyles,
  formFieldStyles
} from '../../../../styles/common/form.styles'

export const InputWrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--space-s);
`

export const SuggestionsDropdown = styled.div`
  ${formFieldStyles}
  width: 100%;
  background: none;
  padding: 0;

  button {
    ${actionButtonStyles}
    color:var(--vantrip-dark);
  }
`
