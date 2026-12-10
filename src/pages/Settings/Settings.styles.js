import styled, { css } from 'styled-components'
import { DefaultButton } from '../../components/ui/DefaultButton/DefaultButton'

export const SettingsContainer = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
`

export const TitleWrapper = styled.div`
  display: flex;
  position: absolute;
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--vantrip-white);

  padding: var(--space-s);
`

export const AvatarWrapper = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  overflow: hidden;
  box-shadow: var(--vantrip-box-shadow-lighter);
`

export const BlurredBg = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;

  object-fit: cover;
  filter: blur(24px) saturate(1.4) brightness(0.8);
  transform: scale(1.1);
  z-index: 0;
  pointer-events: none;
`

export const MainImg = styled.img`
  position: relative;
  z-index: 1;
  width: 100px;
  height: 100%;
  object-fit: cover;
  box-shadow: var(--vantrip-box-shadow-lighter);
`

export const SettingsForm = styled.form`
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: var(--space-s);
  width: 500px;
  align-self: center;
  justify-content: center;
`

const actionButtonStyles = css`
  border-radius: var(--radius-m);
  padding: var(--space-xs) var(--space-xl);
  border: none;
  cursor: pointer;

  &:focus {
    background: transparent;
    outline: none;
  }
`

export const FormField = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
  background-color: color-mix(in srgb, var(--vantrip-light) 20%, transparent);
  padding: var(--space-s);
  border-radius: var(--radius-m);

  input {
    width: 100%;
    padding: var(--space-xs);
    border: none;

    &:focus {
      background-color: var(--vantrip-lighter);
      outline: none;

      &::placeholder {
        color: var(--vantrip-secondary);
      }
    }

    &[type='file'] {
      background-color: color-mix(
        in srgb,
        var(--vantrip-light) 20%,
        transparent
      );
    }

    &[type='file']::file-selector-button {
      ${actionButtonStyles}
      margin-right: 15px;
    }
  }
`

export const PasswordBtn = styled.button`
  ${actionButtonStyles}
  align-self: center;

  &:focus {
    background: var(--vantrip-lighter);
    outline: none;
  }
`

export const SubmitBtn = styled(DefaultButton)`
  margin-top: var(--space-l);
`
