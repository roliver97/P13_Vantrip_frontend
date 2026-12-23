import styled from 'styled-components'
import {
  listContentStyles,
  listHeaderStyles,
  listInputFieldStyles,
  listStyles
} from '../../../../styles/common/list/list.styles'

export const BookingsList = styled.div`
  ${listStyles}
  flex: 1;
`

export const BookingsHeader = styled.div`
  ${listHeaderStyles}
`

export const BookingsContent = styled.div`
  ${listContentStyles}
`

export const InputField = styled.div`
  ${listInputFieldStyles}
`
