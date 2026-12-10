import styled from 'styled-components'
import { ErrorModal } from '../../../ui/common/ErrorModal/ErrorModal'
import { DefaultButton } from '../../../ui/common/DefaultButton/DefaultButton'

export const AuthForm = styled.form`
  display: flex;
  flex-direction: column;
  padding: var(--space-l) 0;
  overflow-y: auto;
`

export const InputsWrapper = styled.div`
  display: flex;
  flex-direction: column;

  gap: var(--space-m);
  flex: 1;

  overflow-y: auto;
  padding-right: 5px;

  &::-webkit-scrollbar {
    width: 3px;
  }

  &::-webkit-scrollbar-track {
    background-color: var(--vantrip-light);
    border-radius: var(--radius-l);
  }

  &::-webkit-scrollbar-thumb {
    border: none;
  }
`

export const InputField = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);

  input {
    border: 1px solid var(--vantrip-primary);
    padding: var(--space-xs);

    &:focus {
      outline: 2px solid var(--vantrip-lighter);
    }
  }
`

export const ErrorForm = styled(ErrorModal)`
  p {
    color: red;
    font-size: 1rem;
    font-weight: 400;
  }
`

export const SubmitBtn = styled(DefaultButton)`
  margin-top: var(--space-l);
`
