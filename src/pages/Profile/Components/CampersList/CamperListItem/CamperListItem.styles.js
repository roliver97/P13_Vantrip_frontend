import styled from 'styled-components'

export const ListVan = styled.div`
  display: flex;
  border-radius: var(--radius-m);
  box-shadow: var(--vantrip-box-shadow);
  background-color: var(--vantrip-primary);
  max-height: 80px;
  width: 100%;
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
