import styled, { css } from 'styled-components'
import { DefaultButton } from '../../components/ui/common/DefaultButton/DefaultButton'
import { device } from '../../styles/breakpoints'

export const PageContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-m);
  padding: var(--space-m);
  width: 100%;
  flex: 1;
`

export const StatusFiltersContainer = styled.div`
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

export const MobileFilterSelect = styled.select`
  display: flex;
  padding: var(--space-xs);
  box-shadow: var(--vantrip-box-shadow-lighter);

  ${device.laptop} {
    display: none;
  }
`

export const FilterButton = styled(DefaultButton)`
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
          color: var(--vantrip-secondary);
        `};
`

export const FilterCountSpan = styled.span`
  font-size: 0.85rem;
  font-weight: 500;
`
