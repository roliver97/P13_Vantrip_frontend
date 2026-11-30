import styled from 'styled-components'

export const CampersContainer = styled.div`
  display: flex;
  flex-direction: column;
  display: flex;
  flex-direction: column;
  max-height: 100%;
  flex: 1;
  gap: var(--space-s);
`

export const CampersList = styled.div`
  overflow-y: auto;
  display: flex;
  flex: 1;
  flex-direction: column;
  box-shadow: var(--vantrip-box-shadow);
  background-color: var(--vantrip-secondary);
  border-radius: var(--radius-m);
  padding: var(--space-s);
  gap: var(--space-m);

  &:first-child {
    flex: 2;
    height: 100%;
  }

  &:nth-child(2) {
    flex: 1;
  }

  &::-webkit-scrollbar {
    width: 4px;
  }

  &::-webkit-scrollbar-track {
    background-color: var(--vantrip-light);
    border-radius: var(--radius-l);
    margin: var(--space-m);
  }

  &::-webkit-scrollbar-thumb {
    border: none;
  }
`

export const ListVan = styled.div`
  display: flex;
  border-radius: var(--radius-m);
  box-shadow: var(--vantrip-box-shadow);
  background-color: var(--vantrip-primary);
  max-height: 80px;
`

export const VanImgWrapper = styled.div`
  width: 250px;
`

export const VanImg = styled.img`
  width: 100%;
  height: 100%;
  border-radius: var(--radius-m) 0 0 var(--radius-m);
  object-fit: cover;
  object-position: center;
`

export const VanContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  align-items: center;
  padding: var(--space-s);
`

export const VanTitle = styled.h4`
  font-size: 1.1rem;
  font-weight: 500;
`
