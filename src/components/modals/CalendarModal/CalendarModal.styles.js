import styled from 'styled-components'
import { ModalLayout } from '../../ui/common/ModalLayout/ModalLayout'
import { device } from '../../../styles/breakpoints'

export const CalendarModalLayout = styled(ModalLayout)`
  ${device.tablet} {
    max-width: 700px;
  }
`
