import { css } from 'styled-components'
import { device } from '../../breakpoints'

const STATUS_PALETTE = {
  approved: {
    bg: 'var(--vantrip-primary)',
    border: '#3c9256',
    color: 'var(--vantrip-light)'
  },
  confirmed: {
    bg: 'var(--vantrip-light)',
    border: '#3c9256',
    color: 'var(--vantrip-primary)'
  },
  pending: {
    bg: 'orange',
    border: 'orange',
    color: '#973c00'
  },
  rejected: {
    bg: '#f75e3f',
    border: '#f75e3f',
    color: '#770000'
  },
  workshop: {
    bg: '#c7c7c7',
    border: '#c7c7c7',
    color: '#2e2e2e'
  },
  discontinued: {
    bg: '#424242',
    border: '#8b8b8b',
    color: 'var(--vantrip-white)'
  },
  cancelled: {
    bg: '#720000',
    border: '#f75e3f',
    color: '#fc8181'
  }
}

const getSelectVariantStyles = ($status) => {
  const theme = STATUS_PALETTE[$status]
  if (!theme) return null

  return css`
    background-color: ${theme.bg};
    color: ${theme.color};
  `
}

const getLinkStatusStyles = ($status) => {
  const theme = STATUS_PALETTE[$status]
  if (!theme) return null

  return css`
    border: 1px solid white;
    border-color: ${theme.border};
  `
}

export const listItemStyles = css`
  position: relative;
  display: flex;
  gap: var(--space-s);
  flex-direction: column;
  max-width: 100%;

  ${({ $fixedFlexDirection }) => {
    if ($fixedFlexDirection) {
      return css`
        flex-direction: column;
        gap: var(--space-xs);
      `
    } else {
      return css`
        ${device.tablet} {
          flex-direction: row;
        }

        ${device.laptop} {
          flex-direction: column;
        }

        ${device.desktop} {
          flex-direction: row;
        }
      `
    }
  }}
`

export const listItemLinkStyles = css`
  display: flex;
  position: relative;
  flex-direction: column;
  width: 100%;
  height: 100%;
  max-width: 100%;
  color: var(--vantrip-white);
  border-radius: var(--radius-m);
  box-shadow: var(--vantrip-box-shadow);
  background-color: var(--vantrip-primary);
  transition: transform 0.1s ease;

  ${({ $status }) => getLinkStatusStyles($status)}

  &:hover {
    transform: scale(1.01);
  }

  ${device.tablet} {
    flex-direction: row;
  }

  ${device.laptop} {
    flex-direction: column;
  }

  ${device.desktop} {
    flex-direction: row;
  }

  &:active {
    color: var(--vantrip-white);
  }

  ${({ $disabled }) => {
    if ($disabled) {
      return css`
        cursor: default;
        &:hover {
          transform: none;
        }
      `
    }
  }}
`

export const listItemTitleStyles = css`
  font-size: 0.95rem;
  font-weight: 500;
  width: 100%;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;

  ${device.desktop} {
    font-size: 1.1rem;
  }
`

export const listItemImgWrapperStyles = css`
  display: flex;
  border-radius: var(--radius-m) var(--radius-m) 0 0;
  overflow: hidden;
  flex: 1;

  ${device.tablet} {
    max-width: 300px;
    border-radius: var(--radius-m) 0 0 var(--radius-m);
  }

  ${device.laptop} {
    max-width: 100%;
    border-radius: var(--radius-m) var(--radius-m) 0 0;
  }

  ${device.desktop} {
    max-width: 300px;
    border-radius: var(--radius-m) 0 0 var(--radius-m);
  }
`

export const listItemContentWrapperStyles = css`
  display: flex;
  flex: 1;
  flex-direction: column;

  align-items: center;
  padding: var(--space-s);
  gap: var(--space-s);
  text-align: center;

  div {
    display: flex;
    flex: 1;
    gap: var(--space-xs);
    align-items: center;

    img {
      width: 1rem;
    }

    p {
      font-size: 0.85rem;

      ${device.desktop} {
        font-size: 1rem;
      }
    }
  }
`

export const listItemOptionsWrapperStyles = css`
  display: flex;
  position: absolute;
  top: 0;

  justify-content: space-between;
  align-items: center;
  padding: var(--space-xs);

  width: 100%;
  height: 60px;
  flex-direction: row;

  ${device.tablet} {
    width: 45px;
    height: 100%;

    flex-direction: column;
    right: 0;
  }

  ${device.laptop} {
    width: 100%;
    height: 60px;
    flex-direction: row;
  }

  ${device.desktop} {
    width: 45px;
    height: 100%;
    flex-direction: column;
  }
`

export const listItemEditButtonStyles = css`
  position: relative;
  right: 0px;
  &:hover {
    background: color-mix(in srgb, var(--vantrip-white) 20%, transparent);
    box-shadow: var(--vantrip-box-shadow-lighter);
    transform: scale(1.05);
  }
`

export const listItemFavoriteButtonStyles = css`
  position: relative;
  right: 0;
  top: 0;
  width: 30px;
  height: 30px;

  img {
    &:hover {
      transform: scale(1.05);
    }
  }
`

export const listItemStatusOptionsWrapperStyles = css`
  display: flex;
  justify-content: center;
  gap: var(--space-xs);
  border-radius: var(--radius-m);
  flex-direction: row;
  min-width: 220px;

  ${device.tablet} {
    flex-direction: column;
    justify-content: start;
  }

  ${device.laptop} {
    flex-direction: row;
  }

  ${device.desktop} {
    flex-direction: column;
    justify-content: start;
  }
`

export const listItemStatusSelectStyles = css`
  text-align: center;
  outline: none;
  border: none;
  color: var(--vantrip-primary);
  font-weight: 500;
  padding: var(--space-xs) 0;

  ${({ $status }) => getSelectVariantStyles($status)}

  ${({ $disabled }) => {
    if ($disabled)
      return css`
        appearance: none;
        -webkit-appearance: none;
        -moz-appearance: none;
        &:hover {
          cursor: not-allowed;
        }
      `
  }}

  flex:1;

  ${device.tablet} {
    flex: none;
  }

  ${device.laptop} {
    flex: 1;
  }

  ${device.desktop} {
    flex: none;
  }

  option {
    background-color: white;
    color: black;
  }
`

export const listItemSubmitStatusButtonStyles = css`
  padding: var(--space-xs) var(--space-m);
`
