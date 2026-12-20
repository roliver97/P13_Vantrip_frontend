import styled from 'styled-components'
import { device } from '../../../../styles/breakpoints'
import { EditButton } from '../../../../components/ui/common/EditButton/EditButton'

export const DetailsContainer = styled.div`
  display: flex;
  flex-direction: row;

  ${device.laptop} {
    flex-direction: column;
  }

  box-shadow: var(--vantrip-box-shadow);
  background-color: var(--vantrip-secondary);
  border-radius: var(--radius-m);
`

export const HeaderDetails = styled.div`
  display: flex;
  flex-direction: column;
  max-width: 150px;

  border-right: 2px solid var(--vantrip-light);

  ${device.laptop} {
    border-right: none;
    max-width: 250px;
  }

  ${device.laptop} {
    max-width: 300px;
  }
`

export const AvatarWrapper = styled.div`
  display: flex;
  width: 100%;
  border-radius: var(--radius-m) 0 0 0;
  overflow: hidden;
  position: relative;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  ${device.laptop} {
    border-radius: var(--radius-m) var(--radius-m) 0 0;
  }
`

export const ProfileEditButton = styled(EditButton)`
  position: absolute;
`

export const TitleWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--vantrip-lighter);
  flex: 1;

  border-top: 2px solid var(--vantrip-light);
  background-color: color-mix(in srgb, var(--vantrip-light) 20%, transparent);

  padding: var(--space-s);
  box-shadow: var(--vantrip-box-shadow-lighter);

  ${device.laptop} {
    border-bottom: 2px solid var(--vantrip-light);
  }
`

export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;

  flex: 1;
`

export const InfoWrapper = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
`

export const InfoField = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  font-weight: 500;
  color: var(--vantrip-light);
  border-bottom: 1px solid var(--vantrip-primary);
  padding: var(--space-s);
  gap: var(--space-xs);
  flex: 1;
  align-items: center;
  font-size: 1rem;
  font-size: 0.9rem;

  ${device.tablet} {
    flex-direction: row;
    gap: none;
  }

  &:last-child {
    border-bottom: none;
  }

  div {
    display: flex;
    flex-direction: column;
    color: var(--vantrip-lighter);

    text-align: end;
    gap: 4px;
  }

  span {
    font-weight: 400;
  }
`

export const ProvincesFieldList = styled.div`
  font-weight: 400;
`
