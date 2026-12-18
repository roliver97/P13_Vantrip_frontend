import styled from 'styled-components'
import {
  actionButtonStyles,
  formFieldStyles,
  submitBtnStyles
} from '../../styles/common/form.styles'

export const SettingsContainer = styled.div`
  display: flex;
  flex: 1;
  position: relative;
  overflow: hidden;
`
export const BlurredBg = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;

  object-fit: cover;
  filter: blur(24px) saturate(0.75) brightness(0.75);
  transform: scale(1.1);
  z-index: -1;
  pointer-events: none;
`

export const AvatarWrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  backdrop-filter: brightness(130%);
  gap: var(--space-s);
  flex: 1;
  justify-content: center;
  align-items: center;
  box-shadow: var(--vantrip-box-shadow);
`

export const TitleWrapper = styled.div`
  display: flex;
  font-size: 1.2rem;
  font-weight: 600;
  align-items: center;
  color: color-mix(in srgb, var(--vantrip-white) 70%, transparent);
`

export const ImageWrapper = styled.div`
  position: relative;
  width: 95%;
  max-width: 500px;
  aspect-ratio: 1 / 1;
  z-index: 1;
  box-shadow: var(--vantrip-box-shadow-lighter);

  &:hover {
    transform: scale(1.01);
    cursor: pointer;

    div {
      opacity: 1;
    }
  }

  &:active {
    transform: scale(0.99);
  }
`

export const MainImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: all ease 0.2s;
`

export const IconOverlay = styled.div`
  opacity: 0;
  width: 100%;
  height: 100%;
  position: absolute;
  left: 0;
  top: 0;
  transition: opacity 0.2s ease;

  background-color: color-mix(in srgb, var(--vantrip-dark) 45%, transparent);
  background-image: url('/src/assets/icons/pencil-icon.svg');
  background-repeat: no-repeat;
  background-position: center;
  background-size: 48px 48px;
`

export const AvatarFakeInput = styled.button`
  width: 95%;
  text-align: center;
  ${actionButtonStyles}
`

export const SettingsForm = styled.form`
  display: flex;
  padding: 0 var(--space-3xl);
  flex-direction: column;
  flex: 5;
  gap: var(--space-s);

  align-self: center;
  justify-content: center;
`

export const PasswordBtn = styled.button`
  ${actionButtonStyles}
  align-self: center;
  width: 100%;
  transition: all ease 0.2s;

  &:focus {
    background: var(--vantrip-lighter);
    outline: none;
  }
`

export const FormField = styled.div`
  ${formFieldStyles}
`

export const SubmitBtn = styled.button`
  ${submitBtnStyles}
`
