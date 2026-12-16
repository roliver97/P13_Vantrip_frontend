import styled from 'styled-components'
import {
  actionButtonStyles,
  formFieldStyles,
  submitBtnStyles
} from '../../styles/common/form.styles'
import { device } from '../../styles/breakpoints'
import { DefaultButton } from '../../components/ui/common/DefaultButton/DefaultButton'

export const CreateCamperContainer = styled.div`
  display: flex;
  flex: 1;
  position: relative;
  overflow: hidden;
`

export const CreateCamperForm = styled.form`
  width: 100%;
  padding: var(--space-m) var(--space-3xl);
  display: flex;
  flex-direction: column;
  gap: var(--space-xl);
`

export const PreviewsContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  gap: var(--space-s);
`

export const PreviewValuesWrapper = styled.div`
  display: none;

  ${device.desktop} {
    display: flex;
  }

  flex: 1;
  min-width: 0;

  flex-direction: column;
  justify-content: space-between;
  background: rgba(0, 0, 0, 0.35);
  box-shadow: var(--vantrip-box-shadow);
  border-radius: var(--radius-m);
  padding: var(--space-m);
`

export const PreviewField = styled.div`
  display: flex;
  justify-content: space-between;
  overflow: hidden;
  gap: var(--space-s);

  p {
    flex-shrink: 0;
  }

  span {
    font-weight: 600;
    white-space: nowrap;
    overflow-x: auto;
    text-overflow: ellipsis;

    &::-webkit-scrollbar {
      height: 3px;
    }
  }
`

export const ImageSliderWrapper = styled.div`
  ${device.desktop} {
    max-width: 600px;
  }
  position: relative;
  align-self: center;
  width: 100%;

  display: flex;
  flex-direction: column;
  gap: var(--space-m);

  div:first-child {
    box-shadow: var(--vantrip-box-shadow);
    border-radius: var(--radius-m);
  }

  > div:last-child {
    box-shadow: var(--vantrip-box-shadow);
    background: rgba(0, 0, 0, 0.35);
  }
`

export const ImagesOptionsWrapper = styled.div`
  position: absolute;
  width: 100%;
  display: flex;
  align-items: center;
  background: rgba(0, 0, 0, 0.55);
  backdrop-filter: blur(1px);
  padding: var(--space-xs);
  justify-content: space-between;

  top: 0;
  right: 0;

  border-radius: var(--radius-m) var(--radius-m) 0 0;

  p {
    justify-self: end;
    font-weight: 600;
    flex: 1;
    text-align: end;
  }
`

export const DeleteImageBtn = styled.button`
  background: none;
  border: none;

  height: 20px;

  img {
    width: 100%;
    height: 100%;
  }
`

export const InputsContainer = styled.div`
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: var(--space-s);

  align-self: center;
  justify-content: center;
`

export const Title = styled.h2``

export const FormField = styled.div`
  ${formFieldStyles}
`

export const SeasonalPricingsBtn = styled.button`
  ${actionButtonStyles}
`

export const FakeInputWrapper = styled.div`
  display: flex;
  gap: var(--space-m);
  align-items: center;
`

export const ImagesFakeInput = styled.button`
  text-align: center;
  flex: 1;
  ${actionButtonStyles}

  &:disabled {
    background: color-mix(in srgb, red 55%, var(--vantrip-light));
    cursor: not-allowed;
  }

  &:hover {
    transform: scale(1);
    font-weight: 400;
  }
`

export const SubmitBtn = styled.button`
  ${submitBtnStyles}
`

export const DeleteBtn = styled(DefaultButton)``

export const SeasonsList = styled.div`
  display: flex;
  gap: var(--space-s);
  font-weight: 600;

  p {
    color: var(--vantrip-dark);
  }
`
