import styled from 'styled-components'
import { DefaultButton } from '../../../../../../components/ui/common/DefaultButton/DefaultButton'

export const TitlesWrapper = styled.div`
  font-size: 1.1rem;
  font-weight: 500;
  width: 100%;
  display: flex;
  justify-content: center;
`

export const FormContainer = styled.form`
  width: 100%;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: var(--space-s);
`

export const FieldsContainer = styled.div`
  display: flex;
  flex-direction: column;
  background-color: color-mix(in srgb, var(--vantrip-primary) 50%, transparent);
  flex: 1;
  border-radius: var(--radius-m);
`

export const FieldWrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  background-color: transparent;
  padding: var(--space-s);
  width: 100%;
  flex: 1;
  gap: var(--space-s);
  border-bottom: 2px solid var(--vantrip-primary);

  &:last-child {
    border-bottom: none;
  }

  label {
    background-color: color-mix(in srgb, var(--vantrip-dark) 50%, transparent);
    color: var(--vantrip-white);
    padding: var(--space-xs) var(--space-s);
    border-radius: var(--radius-s);
  }

  input {
    padding: var(--space-xs) var(--space-s);
    border: 1px solid var(--vantrip-gray);
    border-radius: var(--radius-s);
    outline: none;

    &::placeholder {
      opacity: 60%;
    }

    &:focus {
      outline: 2px solid var(--vantrip-light);
      border: 1px solid transparent;
    }
  }
`

export const ClearButton = styled(DefaultButton)`
  color: white;
`
