import styled, { css } from 'styled-components'
import { device } from '../../../../styles/breakpoints'
import { Link } from 'react-router-dom'

export const DetailContainer = styled.div`
  display: flex;

  flex-direction: column;
  overflow: hidden;
  box-shadow: var(--vantrip-box-shadow);
  background-color: var(--vantrip-secondary);
  width: 100%;
  border-radius: var(--radius-m);

  ${device.tablet} {
    width: 600px;
  }

  ${device.laptop} {
    width: 800px;
  }
`

export const DetailsHeader = styled.div`
  position: relative;
`

export const DetailsLink = styled(Link)`
  width: 40px;
  height: 40px;
  position: absolute;

  z-index: 100;
  border-radius: 100%;
  overflow: hidden;
  border: 1px solid var(--vantrip-gray);
  opacity: 50%;
  transition: all 0.2s ease;

  ${({ $variant }) =>
    $variant === 'edit'
      ? `left: 10px;  top: 10px; border: none; opacity: 100%;   width: 30px;
  height: 30px;`
      : `right: 10px; bottom: 10px; `}

  &:hover {
    transform: scale(1.05);
    border-color: var(--vantrip-white);
    opacity: 100%;
  }

  &:active {
    transform: scale(0.95);
  }
`

export const OwnerAvatar = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
`

export const DetailInfo = styled.div`
  display: flex;
  align-items: center;
  flex-direction: column;
  flex: 1;
`

export const InfoField = styled.div`
  padding: var(--space-m);
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: var(--space-m);

  img {
    width: 20px;
  }

  ${({ $variant }) => {
    switch ($variant) {
      case 'title':
        return css`
          padding: var(--space-l);
          border-bottom: 3px solid var(--vantrip-light);
        `
      case 'subtitle':
        return css`
          border-bottom: 1px solid var(--vantrip-light);

          span {
            font-weight: 500;
          }
        `
      case 'info':
        return css`
          flex-direction: column;
          align-items: center;
          justify-content: space-around;
          text-align: center;
          flex: 1;

          span {
            font-weight: 300;
          }
        `
      case 'price':
        return css`
          gap: var(--space-s);
          text-align: center;
          flex: 1;
          background-color: var(--vantrip-primary);

          border-radius: var(--radius-l);
          border: 10px solid var(--vantrip-secondary);

          div {
          }
        `
    }
  }}
`

export const FieldContentContainer = styled.div`
  display: flex;
  gap: var(--space-s);
  flex-direction: column;
  align-items: center;
  flex: 1;
  height: 100%;
`

export const FieldTitlesWrapper = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  font-weight: 600;
  color: var(--vantrip-lighter);

  span {
    font-weight: 300;
    font-size: 0.95rem;
    color: var(--vantrip-light);
  }
`

export const FieldContentWrapper = styled.div`
  flex: 1;
`

export const PricesSpan = styled.span`
  font-size: 1.4rem;
  font-weight: 600;
  display: flex;
  flex: 1;
  height: 100%;
  align-items: center;
`

export const NightsSpan = styled.span`
  font-size: 1rem;
  color: var(--vantrip-lighter);
  margin-left: 10px;
`

export const CapacityWrapper = styled.div`
  display: flex;
  gap: var(--space-xs);

  span {
    font-size: 20px;
  }
`

export const EditIcon = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
`
