import styled, { css } from 'styled-components'

const actionButtonStyles = css`
  border-radius: var(--radius-m);
  padding: var(--space-xs) var(--space-xl);
  border: none;
  cursor: pointer;
  background-color: color-mix(in srgb, var(--vantrip-white) 40%, transparent);
  color: var(--vantrip-white);
  transition: all ease 0.2s;

  &:hover {
    background-color: color-mix(in srgb, var(--vantrip-white) 80%, transparent);
    font-weight: 600;
    color: var(--vantrip-dark);
  }
`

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
  filter: blur(24px) saturate(1.4) brightness(0.8);
  transform: scale(1.1);
  z-index: -1;
  pointer-events: none;
`

export const AvatarWrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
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
  background-image: url('/src/assets/icons/edit-icon.svg');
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
  }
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

export const SubmitBtn = styled.button`
  margin-top: var(--space-l);
  color: var(--vantrip-white);
  font-weight: 500;
  padding: var(--space-s);
  background-color: color-mix(in srgb, var(--vantrip-primary) 80%, transparent);
  border: none;
  transition: all ease 0.2s;

  &:hover {
    background-color: color-mix(
      in srgb,
      var(--vantrip-secondary) 100%,
      transparent
    );
    font-weight: 700;
  }

  &:active {
    transform: scale(0.99);
  }
`
