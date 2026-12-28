import styled from 'styled-components'
import { FlexContainer } from '../../../../components/ui/common/FlexContainer/FlexContainer'
import { DefaultButton } from '../../../../components/ui/common/DefaultButton/DefaultButton'
import { device } from '../../../../styles/breakpoints'

export const SearchContainer = styled(FlexContainer)`
  width: 100%;
  z-index: 100;

  margin-top: -50svh;
  margin-bottom: 35svh;
  position: sticky;
  top: 72px;

  ${device.laptop} {
    margin-bottom: 50svh;
  }
`

export const InputsContainer = styled.div`
  flex: 4;
  display: flex;
  flex-direction: column;
  border: 2px solid var(--vantrip-secondary);
  border-bottom: none;
  border-radius: var(--radius-l) var(--radius-l) 0 0;
  overflow: hidden;
  transition: border-color 0.2s ease;

  ${device.laptop} {
    border-radius: var(--radius-l) 0 0 var(--radius-l);
    border: 2px solid var(--vantrip-secondary);
    border-right: none;
    flex-direction: row;
  }
`

export const SubmitButton = styled(DefaultButton)`
  flex: 1;
  transition: all 0.2s ease;
  border: 2px solid var(--vantrip-secondary);
  border-radius: 0 0 var(--radius-l) var(--radius-l);
  background-color: var(--vantrip-secondary);
  opacity: 0.9;

  ${device.laptop} {
    border-radius: 0 var(--radius-l) var(--radius-l) 0;
  }

  &:hover {
    border-color: var(--vantrip-light);
    background-color: var(--vantrip-light);
  }
`

export const SearchForm = styled.form`
  display: flex;
  flex-direction: row;
  width: 90%;
  flex-direction: column;

  ${device.laptop} {
    flex-direction: row;
  }

  ${device.tablet} {
    width: 80%;
  }

  &:has(${SubmitButton}:hover) ${InputsContainer} {
    border-color: var(--vantrip-light);
  }
`

export const TextInputWrapper = styled.div`
  flex: 1;
  padding: var(--space-s) var(--space-m);
  display: flex;
  overflow: hidden;
  background-color: var(--vantrip-white);
  border-radius: var(--radius-l) 0 0 0;

  ${device.laptop} {
    border-radius: var(--radius-l) 0 0 var(--radius-l);
  }

  color: var(--vantrip-secondary);

  &:has(input:focus) {
    background-color: var(--vantrip-lighter);

    &::placeholder {
      color: var(--vantrip-secondary);
    }
  }
`

export const TextInput = styled.input`
  outline: none;
  border: none;
  width: 100%;
  border-radius: var(--radius-l);

  text-align: center;

  &:focus {
    background-color: var(--vantrip-lighter);

    &::placeholder {
      color: var(--vantrip-secondary);
    }
  }

  &::placeholder {
    font-size: 0.9rem;
  }
  &::-webkit-input-placeholder {
    font-size: 0.9rem;
  }
  &::-moz-placeholder {
    font-size: 0.9rem;
  }
  &:-ms-input-placeholder {
    font-size: 0.9rem;
  }
`

export const DateSplitWrapper = styled.div`
  flex: 1;
  display: flex;
  outline: none;
  text-align: center;
  border-radius: 0;

  ${device.laptop} {
    border-radius: 0;
  }
`

export const DateButton = styled.button`
  width: 100%;
  display: flex;
  padding: var(--space-s) var(--space-m);
  flex-direction: column;
  align-items: center;
  justify-content: center;
  outline: none;
  border: none;
  text-align: center;
  color: var(--vantrip-gray);
  border-radius: 0;

  ${device.laptop} {
    border-radius: 0;
  }

  div {
    width: 100%;
    font-size: 0.8rem;
    display: flex;
    justify-content: center;
    align-items: end;
  }

  div p {
    font-size: 1rem;
  }

  div span {
    flex: 1;
    font-size: 1rem;
    font-weight: 600;
  }

  &:focus {
    background-color: var(--vantrip-lighter);
    color: var(--vantrip-secondary);
  }

  &:active {
    transform: none;
  }
`

export const ClearButton = styled(DefaultButton)`
  &:hover {
    text-decoration: none;
    font-weight: 600;
  }
`
