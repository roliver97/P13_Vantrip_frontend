import styled from 'styled-components'

export const CampersContainer = styled.div`
  display: flex;
  flex-direction: column;
  max-height: 100%;
  flex: 1;
  gap: var(--space-s);
`

export const CampersListWrapper = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  box-shadow: var(--vantrip-box-shadow);
  background-color: var(--vantrip-secondary);
  border-radius: var(--radius-m);
  padding: var(--space-s);
  gap: var(--space-m);
  overflow-y: auto;

  &::-webkit-scrollbar {
    width: 10px;
  }



  &::-webkit-scrollbar-thumb {
    border: 3px solid var(--vantrip-secondary);
    }
  }
`

export const CampersList = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: safe center;
  align-items: center;
  gap: var(--space-m);

  &:first-child {
    flex: 2;
    height: 100%;
  }

  &:nth-child(2) {
    flex: 1;
  }
`
