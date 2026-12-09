import styled from 'styled-components'

export const DetailsContainer = styled.div`
  display: flex;
  flex-direction: column;
  overflow: hidden;
  max-width: 300px;

  box-shadow: var(--vantrip-box-shadow);
  background-color: var(--vantrip-secondary);
  border-radius: var(--radius-m);
`

export const AvatarWrapper = styled.div`
  width: 300px;
  max-height: 300px;
  min-height: 200px;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`

export const TitleWrapper = styled.div`
  display: flex;
  justify-content: center;
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--vantrip-lighter);
  border-bottom: 2px solid var(--vantrip-light);
  border-top: 2px solid var(--vantrip-light);
  background-color: color-mix(in srgb, var(--vantrip-light) 20%, transparent);

  padding: var(--space-s);
  box-shadow: var(--vantrip-box-shadow-lighter);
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
  justify-content: space-between;
  font-weight: 500;
  color: var(--vantrip-light);
  border-bottom: 1px solid var(--vantrip-primary);
  padding: var(--space-s);
  flex: 1;
  align-items: center;
  font-size: 1rem;
  font-size: 0.9rem;

  &:last-child {
    border-bottom: none;
  }

  div {
    display: flex;
    flex-direction: column;
    color: var(--vantrip-lighter);
    align-items: end;
    gap: 4px;
  }

  span {
    font-weight: 400;
  }
`

export const ProvincesFieldList = styled.div`
  font-weight: 400;
`
