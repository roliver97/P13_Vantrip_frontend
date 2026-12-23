import { Link } from 'react-router-dom'
import styled from 'styled-components'
import { FavoriteButton } from '../../../common/FavoriteButton/FavoriteButton'
import { EditButton } from '../../../common/EditButton/EditButton'
import { DefaultButton } from '../../../common/DefaultButton/DefaultButton'
import {
  listItemStyles,
  listItemContentWrapperStyles,
  listItemEditButtonStyles,
  listItemFavoriteButtonStyles,
  listItemImgWrapperStyles,
  listItemLinkStyles,
  listItemOptionsWrapperStyles,
  listItemStatusOptionsWrapperStyles,
  listItemStatusSelectStyles,
  listItemSubmitStatusButtonStyles,
  listItemTitleStyles
} from '../../../../../styles/common/list/listItem.styles'

export const VanCard = styled.div`
  ${listItemStyles}
`

export const VanLink = styled(Link)`
  ${listItemLinkStyles}
`

export const VanImgWrapper = styled.div`
  ${listItemImgWrapperStyles}
`

export const VanContentWrapper = styled.div`
  ${listItemContentWrapperStyles}
`

export const VanTitle = styled.h4`
  ${listItemTitleStyles}
`

export const VanOptionsWrapper = styled.div`
  ${listItemOptionsWrapperStyles}
`

export const VanEditButton = styled(EditButton)`
  ${listItemEditButtonStyles}
`

export const VanFavoriteButton = styled(FavoriteButton)`
  ${listItemFavoriteButtonStyles}
`

export const VanStatusOptionsWrapper = styled.div`
  ${listItemStatusOptionsWrapperStyles}
`

export const StatusSelect = styled.select`
  ${listItemStatusSelectStyles}
`

export const SubmitStatusButton = styled(DefaultButton)`
  ${listItemSubmitStatusButtonStyles}
`
