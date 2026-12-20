import styled from 'styled-components'
import { ItemsSlider } from '../../common/ItemsSlider/ItemsSlider'

export const IndexCount = styled.p`
  text-align: center;
  font-weight: 600;
  padding: var(--space-xs);
  padding-top: var(--space-m);
`

export const InfoWrapper = styled.div`
  padding: var(--space-s);
`

export const CamperItemsSlider = styled(ItemsSlider)`
  background: red;
`

export const LinksWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`
