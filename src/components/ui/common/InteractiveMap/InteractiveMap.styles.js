import { Marker, Popup } from 'react-leaflet'
import styled from 'styled-components'

export const StyledMarker = styled(Marker)`
  color: green;
`

export const StyledPopup = styled(Popup)`
  max-width: 250px;
  .leaflet-popup-content {
    padding: 0;
    margin: 0;
  }

  .leaflet-popup-content-wrapper {
    padding: 0;
    overflow: hidden;
    box-shadow: var(--vantrip-box-shadow);
    border-radius: var(--radius-m);
  }

  .leaflet-popup-content {
    margin: 0;
  }
`
