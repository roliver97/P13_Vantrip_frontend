import styled from 'styled-components'
import { device } from '../../../../styles/breakpoints'
import { Link } from 'react-router-dom'

export const Nav = styled.nav`
  display: flex;
  align-items: center;
  padding: var(--space-s) var(--space-m);
  justify-content: space-between;
`

export const LogoWrapper = styled.div`
  display: flex;
  align-items: center;
  width: 200px;
`

export const LogoLink = styled(Link)`
  display: flex;
  align-items: center;
  text-decoration: none;
  height: 30px;
  transition: transform 0.1s ease-in-out;

  &:active {
    transform: scale(0.98);
  }
`

export const LogoIcon = styled.img`
  height: 100%;
  ${device.tablet} {
    display: none;
  }
`

export const LogoIconFull = styled.img`
  display: none;
  height: 100%;
  ${device.tablet} {
    display: block;
  }
`

export const HamburgerButton = styled.button`
  z-index: 1000;
  font-weight: 400;
  color: var(--vantrip-white);
  background: none;
  border: none;
  font-size: 1.5rem;
  ${device.laptop} {
    display: none;
  }
`

export const LinksContainer = styled.div`
  display: flex;
  flex: 1;
  z-index: 1000;
  flex-direction: column;

  position: fixed;
  top: 0;
  right: 0;
  width: 75%;
  height: 100%;
  justify-content: center;
  align-items: center;
  gap: var(--space-xxl);
  padding: var(--space-xxl) 0;

  border-left: 1px solid var(--vantrip-light);
  background-color: var(--vantrip-secondary);
  box-shadow: ${({ $isOpen }) =>
    $isOpen ? '-5px 0 20px rgba(0, 0, 0, 0.5)' : 'none'};
  transform: ${({ $isOpen }) =>
    $isOpen ? 'translateX(0)' : 'translateX(100%)'};
  transition: transform 0.1s ease-in-out;

  ${device.laptop} {
    border-left: none;
    position: static;
    flex-direction: row;
    gap: var(--space-xl);
    transform: none;
    padding: 0;
    box-shadow: none;
    background-color: transparent;
    justify-content: space-between;
  }
`

export const LinksWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-m);
  align-items: center;

  width: 100%;

  a {
    color: var(--vantrip-white);
    text-decoration: none;
    font-size: 1rem;
    font-weight: 500;
    transition: color 0.2s ease;
    height: 30px;
    display: flex;
    align-items: center;
    text-align: center;

    &:hover {
      color: var(--vantrip-lighter);
    }

    &:active {
      transform: scale(0.98);
    }
  }

  ${device.laptop} {
    flex: 1;
    justify-content: center;
    flex-direction: row;
    gap: var(--space-l);
  }

  ${device.laptop} {
    gap: var(--space-xl);
  }
`

export const ActionsWrapper = styled.div`
  display: flex;
  align-items: start;
  gap: var(--space-m);
  width: 100%;
  justify-content: start;
  padding: var(--space-s);
  position: fixed;
  top: 0;

  ${device.tablet} {
    padding: 0;
    width: auto;
    justify-content: end;
    position: static;
  }
`

export const ProfileButton = styled.button`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 30px;
  height: 30px;
  background: transparent;
  border: none;
  border-radius: 100%;
  overflow: hidden;
  &:hover {
    transform: scale(1.05);
    transition: transform 0.1s ease-in-out;
  }

  img {
    width: 100%;
  }
`

export const LanguageButton = styled.button`
  background: transparent;
  border: 1px solid var(--vantrip-light);
  color: var(--vantrip-white);
  padding: 6px 12px;
  border-radius: 20px;
  cursor: pointer;
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: border-color 0.2s ease;
  text-wrap: nowrap;

  &:hover {
    border-color: var(--vantrip-white);
  }

  span {
    display: flex;
    align-items: center;
  }
`
