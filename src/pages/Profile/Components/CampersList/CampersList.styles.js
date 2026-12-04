import styled from 'styled-components'

export const CampersContainer = styled.div`
  display: flex;
  flex-direction: column;
  max-height: 100%;
  flex: 1;
  gap: var(--space-m);
`

export const CampersList = styled.div`
  display: flex;
  flex-direction: column;
  background-color: var(--vantrip-secondary);
  border-radius: var(--radius-m);
  box-shadow: var(--vantrip-box-shadow);

  flex: 1;

  overflow: hidden;
  min-height: 0;
`

export const ListTitle = styled.h4`
  align-self: start;
  padding: var(--space-s);
  position: sticky;
  top: 0;
  box-shadow: var(--vantrip-box-shadow-lighter);
  width: 100%;
  background-color: var(--vantrip-secondary);
  z-index: 5;
`

export const ListContent = styled.div`
  display: flex;
  flex: 1;
  min-height: 0;
  padding: var(--space-s);
  flex-direction: column;
  align-items: center;
  justify-content: safe center;
  gap: var(--space-m);

  overflow-y: auto;

  &::-webkit-scrollbar {
    width: 9px;
  }

  &::-webkit-scrollbar-track {
    background-color: var(--vantrip-secondary);
    border-radius: var(--radius-l);
    margin: 15px;
  }

  &::-webkit-scrollbar-thumb {
    border: 3px solid var(--vantrip-secondary);
  }
`
