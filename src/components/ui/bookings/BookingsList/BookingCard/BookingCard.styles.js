import styled from 'styled-components'
import {
  listItemContentWrapperStyles,
  listItemImgWrapperStyles,
  listItemLinkStyles,
  listItemStatusOptionsWrapperStyles,
  listItemStatusSelectStyles,
  listItemSubmitStatusButtonStyles,
  listItemTitleStyles
} from '../../../../../styles/common/list/listItem.styles'
import { DefaultButton } from '../../../common/DefaultButton/DefaultButton'

export const BookingCard = styled.article`
  ${listItemLinkStyles}
`

export const BookingImgWrapper = styled.div`
  ${listItemImgWrapperStyles}
  flex:2;
`

export const BookingTitle = styled.h3`
  ${listItemTitleStyles}
`

export const BookingContentWrapper = styled.div`
  ${listItemContentWrapperStyles}
  align-items:start;
  text-align: start;
  flex: 2;
`

export const BookingStatusOptionsContainer = styled.div`
  ${listItemStatusOptionsWrapperStyles}
  padding: var(--space-m);
  gap: var(--space-m);
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  flex: 1;
`

export const StatusOptionsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-s);
  width: 100%;
`

export const StatusSelect = styled.select`
  ${listItemStatusSelectStyles}
`

export const SubmitStatusButton = styled(DefaultButton)`
  ${listItemSubmitStatusButtonStyles}
  box-shadow: var(--vantrip-box-shadow-lighter)
`

export const RejectionReasonText = styled.p`
  color: red;
  font-weight: 500;
`

export const CancelButton = styled(DefaultButton)``

export const BookerInfoWrapper = styled.div`
  flex: 1;
  gap: var(--space-xs);
  display: flex;
  flex-direction: column;
`

export const BookerInfoField = styled.div`
  flex: 1;
`
