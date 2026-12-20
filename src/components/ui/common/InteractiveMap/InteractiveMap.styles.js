import { Marker, Popup } from 'react-leaflet'
import styled from 'styled-components'

export const StyledMarker = styled(Marker)`
  color: green;
`

export const StyledPopup = styled(Popup)`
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
    width: 100% !important;
    min-width: 0;
    padding: 0;
    margin: 0;
  }
`
