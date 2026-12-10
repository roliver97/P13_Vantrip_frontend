import styled from 'styled-components'
import { DefaultButton } from '../../ui/common/DefaultButton/DefaultButton'

export const PasswordForm = styled.form`
  display: flex;
  flex-direction: column;
`

export const FormField = styled.div`
  display: flex;
  gap: var(--space-s);
  align-items: center;
  padding: var(--space-s);

  input {
    padding: var(--space-xs);
    border: 1px solid var(--vantrip-light);
    text-align: center;

    &:focus {
      background-color: var(--vantrip-lighter);
      outline: none;

      &::placeholder {
        color: var(--vantrip-secondary);
      }
    }
  }
`

export const SubmitBtn = styled(DefaultButton)`
  margin-top: var(--space-l);
  align-self: center;
`
