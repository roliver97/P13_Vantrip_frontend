import { Link } from 'react-router-dom'
import styled from 'styled-components'

export const ListVan = styled.div`
  display: flex;
  border-radius: var(--radius-m);
  box-shadow: var(--vantrip-box-shadow);
  background-color: var(--vantrip-primary);
  max-height: 80px;
  flex-shrink: 0;
  width: 100%;
  overflow: hidden;

  &:hover {
    transform: scale(1.01);
  }

  transition: transform 0.1s ease;
`

export const VanLink = styled(Link)`
  display: flex;
  flex: 1;
  color: var(--vantrip-white);

  &:active {
    color: var(--vantrip-white);
  }
`

export const VanImgWrapper = styled.div`
  width: 250px;
  display: flex;
`

export const VanContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  align-items: center;
  padding: var(--space-s);

  div {
    display: flex;

    img {
      width: 1rem;
    }
  }
`

export const VanTitle = styled.h4`
  font-size: 1.1rem;
  font-weight: 500;
`

export const VanOwnerWrapper = styled.div`
  background: green;
  width: 50px;
  transition: all 0.2s ease;

  &:hover {
    box-shadow: var(--vantrip-box-shadow-highlight);
    transform: scale(1.05);
  }
`

export const VanOwnerLink = styled(Link)``

export const VanOwnerAvatar = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
`
