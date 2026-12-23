import styled from 'styled-components'
import { DefaultButton } from '../../../../components/ui/common/DefaultButton/DefaultButton'

import {
  filterBarButtonStyles,
  filterBarContainerStyles,
  filterBarCountSpanStyles,
  filterBarWrapperStyles,
  filterBarMobileSelectStyles
} from '../../../../styles/common/filterBar'

export const FiltersContainer = styled.div`
  ${filterBarContainerStyles}
`

export const StatusFiltersWrapper = styled.div`
  ${filterBarWrapperStyles}
  overflow-x: auto;
`

export const MobileFilterSelect = styled.select`
  ${filterBarMobileSelectStyles}
`

export const FilterButton = styled(DefaultButton)`
  ${filterBarButtonStyles}
`

export const FilterCountSpan = styled.span`
  ${filterBarCountSpanStyles}
`
