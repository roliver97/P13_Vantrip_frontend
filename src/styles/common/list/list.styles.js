import { css } from 'styled-components'
import { device } from '../../breakpoints'
import { formFieldStyles } from '../form.styles'

export const listStyles = css`
  display: flex;
  width: 100%;

  flex-direction: column;
  background-color: var(--vantrip-secondary);
  border-radius: var(--radius-m);
  box-shadow: var(--vantrip-box-shadow);

  flex: 2;

  overflow: hidden;
`

export const listHeaderStyles = css`
  align-self: start;
  padding: var(--space-s);
  position: sticky;
  top: 0;
  box-shadow: var(--vantrip-box-shadow-lighter);
  width: 100%;
  background-color: var(--vantrip-secondary);
  z-index: 5;
`

export const listContentStyles = css`
  ${({ $isListEmpty }) =>
    $isListEmpty
      ? css`
          display: flex;
          align-items: center;
          justify-content: center;
          flex: 1;
          text-align: center;
        `
      : css`
          display: grid;
          align-items: stretch;
          justify-content: center;
          grid-template-columns: repeat(
            auto-fit,
            minmax(min(100%, 210px), 1fr)
          );
        `}

  min-height: 0;
  padding: var(--space-s);
  flex-direction: column;
  gap: var(--space-m);
  overflow-y: auto;

  &::-webkit-scrollbar {
    width: 9px;
  }

  &::-webkit-scrollbar-track {
    background-color: var(--vantrip-secondary);
    border-radius: var(--radius-l);
    margin: 15px;
  }

  &::-webkit-scrollbar-thumb {
    border: 3px solid var(--vantrip-secondary);
  }

  ${device.tablet} {
    grid-template-columns: 1fr;
  }

  ${device.laptop} {
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
  }

  ${device.desktop} {
    grid-template-columns: 1fr;
  }
`

export const listInputFieldStyles = css`
  ${formFieldStyles}
  padding: 0;
  width: 100%;
  grid-column: 1 / -1;

  input {
    border: 3px solid var(--vantrip-lighter);

    &:focus {
      border-color: var(--vantrip-light);
    }
  }
`
