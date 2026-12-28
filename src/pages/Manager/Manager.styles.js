import styled from 'styled-components'
import {
  filterBarButtonStyles,
  filterBarContainerStyles,
  filterBarMobileSelectStyles,
  filterBarWrapperStyles
} from '../../styles/common/filterBar'
import { device } from '../../styles/breakpoints'

export const PageContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
  padding: var(--space-m);
  width: 100%;
  flex: 1;

  ${device.laptop} {
    gap: var(--space-m);
  }
`

export const CategoriesContainer = styled.div`
  ${filterBarContainerStyles}
`

export const CategoriesFiltersWrapper = styled.div`
  ${filterBarWrapperStyles}
`

export const MobileCategorySelect = styled.select`
  ${filterBarMobileSelectStyles}
`

export const CategoryButton = styled.button`
  ${filterBarButtonStyles}
  padding:var(--space-xs) var(--space-m);
  border: none;
  font-weight: 600;
`
