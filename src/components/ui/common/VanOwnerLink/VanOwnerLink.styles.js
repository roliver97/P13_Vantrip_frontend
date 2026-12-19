import { Link } from 'react-router-dom'
import styled from 'styled-components'

export const VanOwnerLink = styled(Link)`
  width: 30px;
  height: 30px;
  display: flex;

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

export const VanOwnerAvatar = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
`
