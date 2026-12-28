import styled from 'styled-components'
import {
  filterBarButtonStyles,
  filterBarWrapperStyles
} from '../../styles/common/filterBar'

export const PageContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-m);
  padding: var(--space-m);
  width: 100%;
  flex: 1;
`

export const CategoriesContainer = styled.div`
  ${filterBarWrapperStyles}
`

export const CategoryButton = styled.button`
  ${filterBarButtonStyles}
  padding:var(--space-xs) var(--space-m);
  border: none;
  font-weight: 600;
`
