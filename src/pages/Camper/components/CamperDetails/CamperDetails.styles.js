import styled, { css } from 'styled-components'
import { device } from '../../../../styles/breakpoints'
import { Link } from 'react-router-dom'

export const DetailContainer = styled.article`
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: var(--vantrip-box-shadow);
  background-color: var(--vantrip-secondary);
  width: 100%;
  border-radius: var(--radius-m);

  ${device.laptop} {
    max-width: 500px;
  }
`

export const DetailsHeader = styled.div`
  position: relative;
  display: flex;
  width: 100%;
  aspect-ratio: 16 / 10;
  min-height: 240px;
  max-height: 440px;
  img {
    overflow: hidden;
  }
`

export const DetailsLink = styled(Link)`
  width: 40px;
  height: 40px;
  position: absolute;
  z-index: 10;
  border-radius: 50%;
  overflow: hidden;
  border: 1px solid var(--vantrip-gray);
  opacity: 0.85;
  transition:
    transform 0.2s ease,
    border-color 0.2s ease,
    opacity 0.2s ease;

  ${({ $variant }) =>
    $variant === 'edit'
      ? css`
          left: 12px;
          top: 12px;
          width: 34px;
          height: 34px;
          border: none;
          opacity: 1;
        `
      : css`
          right: 12px;
          bottom: 12px;
        `}

  &:hover {
    transform: scale(1.05);
    border-color: var(--vantrip-white);
    opacity: 1;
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
  display: block;
`

export const DetailInfo = styled.div`
  display: flex;
  flex-direction: column;
  background-color: var(--vantrip-secondary);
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
    flex-shrink: 0;
  }

  ${({ $variant }) => {
    switch ($variant) {
      case 'title':
        return css`
          padding: var(--space-l) var(--space-m);
          border-bottom: 2px solid var(--vantrip-light);
          text-align: center;
        `
      case 'subtitle':
        return css`
          flex-wrap: wrap;
          border-bottom: 1px solid var(--vantrip-light);

          span {
            font-weight: 500;
          }
        `
      case 'info':
        return css`
          flex-direction: column;
          text-align: center;
          gap: var(--space-s);

          max-height: 150px;

          p:first-child {
            overflow-y: auto;
            overflow-x: hidden;
            overflow-wrap: anywhere;
            word-break: break-word;
            width: 100%;
            min-width: 0;
          }

          span {
            font-weight: 300;
          }
        `
      case 'price':
        return css`
          flex-direction: column;
          gap: var(--space-m);
          margin: var(--space-s);
          width: calc(100% - var(--space-s) * 2);
          background-color: var(--vantrip-primary);
          border-radius: var(--radius-m);

          ${device.tablet} {
            flex-direction: row;
            align-items: stretch;
          }
        `
      default:
        return null
    }
  }}
`

export const FieldContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-xs);
  flex: 1;
  text-align: center;
`

export const FieldTitlesWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  font-weight: 600;
  color: var(--vantrip-lighter);

  span {
    font-weight: 300;
    font-size: 0.9rem;
    color: var(--vantrip-light);
  }
`

export const FieldContentWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
`

export const PricesSpan = styled.span`
  font-size: 1.1rem;
  font-weight: 600;
  display: inline-flex;
  align-items: baseline;
  gap: 6px;

  ${device.laptop} {
    font-size: 1.4rem;
  }
`

export const NightsSpan = styled.span`
  font-size: 0.95rem;
  font-weight: 400;
  color: var(--vantrip-lighter);
`

export const CapacityWrapper = styled.div`
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);

  span {
    font-size: 1.15rem;
    font-weight: 500;
  }
`

export const EditIcon = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  display: block;
`
