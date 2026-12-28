import styled from 'styled-components'
import { TitleComponent } from '../../../../components/ui/common/Title/Title'
import { device } from '../../../../styles/breakpoints'

import heroBg from '../../../../assets/images/hero-bg.webp'

export const HeroSection = styled.section`
  background-image:
    linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.8)), url(${heroBg});

  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  overflow: hidden;

  min-height: calc(100svh - 52px);

  box-shadow: var(--vantrip-box-shadow);
`

export const HeroTitle = styled(TitleComponent)`
  width: 100%;
  display: flex;
  height: 280px;
  flex-direction: column;

  ${device.laptop} {
    height: 160px;
    justify-content: space-between;

    & div:first-child {
      margin-left: -400px;
    }

    & div:nth-child(2) {
      margin-left: 400px;
    }
  }
`
