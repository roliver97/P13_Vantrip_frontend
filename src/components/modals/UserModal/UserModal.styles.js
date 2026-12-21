import styled, { css } from 'styled-components'
import { DefaultButton } from '../../ui/common/DefaultButton/DefaultButton'
import { device } from '../../../styles/breakpoints'

export const UserHeader = styled.div`
  display: flex;
  justify-content: center;
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
  margin-bottom: var(--space-m);
  padding: 0 var(--space-3xl);

  button {
    margin-bottom: var(--space-xs);
    border: none;
    width: 100%;
    height: 50px;
    padding: var(--space-s);
    background: none;
    display: flex;
    gap: var(--space-m);
    font-size: 0.85rem;
    font-weight: 600;
    justify-content: center;
    align-items: center;
    color: var(--vantrip-gray);
    transition: all 0.2s ease;
    padding: var(--space-xs) var(--space-m);

    &:hover {
      color: var(--vantrip-black);
      background: var(--vantrip-gray-soft);
    }

    &:active {
      transform: scale(0.95);
    }

    img {
      border-radius: 100%;
      height: 100%;
    }
  }
`

export const MenuContainer = styled.div`
  display: flex;
  flex-direction: column;

  gap: var(--space-m);
  padding: var(--space-m);
  padding-top: 0;
  margin-top: var(--space-l);
`

export const MenuButton = styled(DefaultButton)`
  width: 100%;
  max-width: 100%;
  border: none;
  padding: var(--space-xs) var(--space-s);
  display: flex;
  gap: var(--space-xs);
  justify-content: center;
  align-self: center;
  align-items: end;

  p {
    flex: 1;
  }

  img {
    width: 20px;
    height: 20px;
  }

  ${({ $variant }) =>
    $variant === 'logout' &&
    css`
      font-weight: 600;
      font-size: 1rem;
      padding: var(--space-s) var(--space-m);
      margin-top: var(--space-l);
    `}
`

export const AdminButtonsWrapper = styled.div`
  margin-top: var(--space-l);
`
