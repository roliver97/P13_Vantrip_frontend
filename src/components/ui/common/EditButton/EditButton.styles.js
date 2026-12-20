import { Link } from 'react-router-dom'
import styled from 'styled-components'

export const EditButtonLink = styled(Link)`
  position: absolute;
  top: 5px;
  right: 5px;
  width: 35px;
  height: 35px;
  padding: 5px;
  border-radius: 100%;

  &:hover {
    background: color-mix(in srgb, var(--vantrip-white) 20%, transparent);
    box-shadow: var(--vantrip-box-shadow-lighter);
    transform: scale(1.05);
  }

  img {
    width: 100%;
    object-fit: contain;
    object-position: center;
  }
`
