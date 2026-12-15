// src/styles/form.styles.js
import { css } from 'styled-components'

export const actionButtonStyles = css`
  border-radius: var(--radius-m);
  padding: var(--space-xs) var(--space-xl);
  border: none;
  cursor: pointer;
  background-color: color-mix(in srgb, var(--vantrip-white) 40%, transparent);
  color: var(--vantrip-white);
  transition: all ease 0.2s;

  &:hover {
    background-color: color-mix(in srgb, var(--vantrip-white) 80%, transparent);
    font-weight: 600;
    color: var(--vantrip-dark);
  }
`

export const formFieldStyles = css`
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
  background-color: color-mix(in srgb, var(--vantrip-light) 60%, transparent);
  padding: var(--space-s);
  border-radius: var(--radius-m);

  input,
  textarea {
    width: 100%;
    padding: var(--space-xs);
    border: none;
    resize: none;

    &:focus {
      background-color: var(--vantrip-lighter);
      outline: none;

      &::placeholder {
        color: var(--vantrip-secondary);
      }
    }
  }
`

export const submitBtnStyles = css`
  margin-top: var(--space-l);
  color: var(--vantrip-white);
  font-weight: 500;
  padding: var(--space-s);
  background-color: color-mix(in srgb, var(--vantrip-primary) 80%, transparent);
  border: none;
  transition: all ease 0.2s;

  &:hover {
    background-color: color-mix(
      in srgb,
      var(--vantrip-secondary) 100%,
      transparent
    );
    font-weight: 700;
  }

  &:active {
    transform: scale(0.99);
  }
`
