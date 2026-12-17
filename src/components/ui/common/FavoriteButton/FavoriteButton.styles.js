import styled from 'styled-components'

export const FavoriteButton = styled.button`
  width: 30px;
  height: 30px;
  position: absolute;
  display: flex;
  justify-content: center;
  align-items: center;
  top: 10px;
  right: 10px;
  z-index: 100;
  background: transparent;
  border: none;
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.05);
  }

  &:active {
    transform: scale(0.95);
  }
`

export const FavoriteIcon = styled.img`
  width: 100%;
  height: 100%;
`
