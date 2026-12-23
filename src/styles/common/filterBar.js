import { css } from 'styled-components'
import { device } from '../breakpoints'

export const filterBarContainerStyles = css`
  display: flex;
  flex-direction: column;
  width: 100%;
`

export const filterBarWrapperStyles = css`
  display: none;
  justify-content: center;
  gap: var(--space-m);
  box-shadow: var(--vantrip-box-shadow-lighter);
  padding: var(--space-xs);
  border-radius: var(--radius-m);
  background-color: color-mix(
    in srgb,
    var(--vantrip-primary) 75%,
    var(--vantrip-dark)
  );

  ${device.laptop} {
    display: flex;
  }
`

export const filterBarMobileSelectStyles = css`
  display: flex;
  padding: var(--space-xs);
  box-shadow: var(--vantrip-box-shadow-lighter);

  ${device.laptop} {
    display: none;
  }
`

export const filterBarButtonStyles = css`
  &:hover {
    color: var(--vantrip-lighter);
  }

  ${({ $active }) =>
    $active
      ? css`
          background-color: var(--vantrip-light);
          color: var(--vantrip-primary);
          &:hover {
            color: var(--vantrip-primary);
          }
        `
      : css`
          background-color: transparent;
          color: var(--vantrip-light);
        `};
`

export const filterBarCountSpanStyles = css`
  font-size: 0.85rem;
  font-weight: 500;
`
