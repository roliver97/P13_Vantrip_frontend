import { Link } from 'react-router-dom'
import styled from 'styled-components'
import { device } from '../../../../../styles/breakpoints'
import { FavoriteButton } from '../../../common/FavoriteButton/FavoriteButton'

export const ListVan = styled.div``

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
  justify-content: space-between;
  align-items: center;
  padding: var(--space-xs);

  width: 100%;
  height: 60px;
  flex-direction: row;

  ${device.tablet} {
    width: 40px;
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
    width: 40px;
    height: 100%;
    flex-direction: column;
  }
`

export const VanInternalLink = styled(Link)`
  width: 30px;
  height: 30px;

  border-radius: 100%;
  overflow: hidden;
  justify-content: center;
  align-items: center;

  &:hover {
    background: color-mix(in srgb, var(--vantrip-white) 20%, transparent);
    box-shadow: var(--vantrip-box-shadow-lighter);
    transform: scale(1.05);
  }
`

export const VanFavoriteButton = styled(FavoriteButton)`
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

export const VanOwnerAvatar = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
`

export const VanOptionsIcon = styled.img`
  width: 100%;
  padding: var(--space-xs);
  object-fit: contain;
  object-position: center;
`
