import styled from 'styled-components'
import {
  actionButtonStyles,
  formFieldStyles,
  submitBtnStyles
} from '../../styles/common/form.styles'

export const CreateCamperContainer = styled.div`
  display: flex;
  flex: 1;
  position: relative;
  overflow: hidden;
`

export const Title = styled.h2``

export const CreateCamperForm = styled.form`
  display: flex;
  padding: 0 var(--space-3xl);
  flex-direction: column;
  flex: 5;
  gap: var(--space-s);

  align-self: center;
  justify-content: center;
`

export const FormField = styled.div`
  ${formFieldStyles}
`

export const SeasonalPricingsBtn = styled.button`
  ${actionButtonStyles}
`

export const SubmitBtn = styled.button`
  ${submitBtnStyles}
`
