import styled from 'styled-components'
import { DefaultButton } from '../../ui/common/DefaultButton/DefaultButton'

export const InputForm = styled.form`
  display: flex;
  flex-direction: column;
`

export const FormField = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-s);
  align-items: center;
  padding: var(--space-s);
  width: 100%;

  input,
  textarea {
    padding: var(--space-xs);
    width: 100%;
    height: 100%;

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
