import { Link } from 'react-router-dom'
import styled, { css } from 'styled-components'
import { device } from '../../../../../styles/breakpoints'
import { FavoriteButton } from '../../../common/FavoriteButton/FavoriteButton'
import { EditButton } from '../../../common/EditButton/EditButton'
import { DefaultButton } from '../../../common/DefaultButton/DefaultButton'

const STATUS_PALETTE = {
  approved: {
    bg: 'var(--vantrip-primary)',
    color: 'var(--vantrip-light)',
    mixPercent: '0%'
  },
  pending: {
    bg: 'orange',
    color: '#973c00',
    mixPercent: '20%'
  },
  rejected: {
    bg: '#f75e3f',
    color: '#770000',
    mixPercent: '20%'
  },
  workshop: {
    bg: '#c7c7c7',
    color: '#2e2e2e',
    mixPercent: '40%'
  },
  discontinued: {
    bg: '#424242',
    color: 'var(--vantrip-white)',
    mixPercent: '0%'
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
    background-color: color-mix(
      in srgb,
      var(--vantrip-primary) ${theme.mixPercent},
      ${theme.bg}
    );
  `
}

export const VanCard = styled.div`
  position: relative;
  display: flex;
  gap: var(--space-s);
  flex-direction: column;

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

export const VanLink = styled(Link)`
  display: flex;
  position: relative;
  flex-direction: column;
  width: 100%;
  min-width: 295px;
  height: auto;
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

export const VanImgWrapper = styled.div`
  width: 100%;
  display: flex;
  border-radius: var(--radius-m) var(--radius-m) 0 0;
  overflow: hidden;

  ${device.tablet} {
    width: 200px;
    border-radius: var(--radius-m) 0 0 var(--radius-m);
  }

  ${device.laptop} {
    width: 100%;
    border-radius: var(--radius-m) var(--radius-m) 0 0;
  }

  ${device.desktop} {
    width: 200px;
    border-radius: var(--radius-m) 0 0 var(--radius-m);
  }
`

export const VanContentWrapper = styled.div`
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

export const VanTitle = styled.h4`
  font-size: 0.9rem;
  font-weight: 500;

  ${device.desktop} {
    font-size: 1.1rem;
  }
`

export const VanOptionsWrapper = styled.div`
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

export const VanEditButton = styled(EditButton)`
  position: relative;
  right: 0px;
  &:hover {
    background: color-mix(in srgb, var(--vantrip-white) 20%, transparent);
    box-shadow: var(--vantrip-box-shadow-lighter);
    transform: scale(1.05);
  }
`

export const VanFavoriteButton = styled(FavoriteButton)`
  position: relative;
  right: 0;
  top: 5px;
  width: 30px;
  height: 30px;

  img {
    &:hover {
      transform: scale(1.05);
    }
  }
`

export const VanOptionsIcon = styled.img`
  width: 100%;
  padding: var(--space-xs);
  object-fit: contain;
  object-position: center;
`

export const VanStatusOptionsWrapper = styled.div`
  display: flex;
  justify-content: center;
  gap: var(--space-xs);
  border-radius: var(--radius-m);
  flex-direction: row;
  min-width: 250px;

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

export const StatusSelect = styled.select`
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

export const SubmitStatusButton = styled(DefaultButton)`
  padding: var(--space-xs) var(--space-m);
`
