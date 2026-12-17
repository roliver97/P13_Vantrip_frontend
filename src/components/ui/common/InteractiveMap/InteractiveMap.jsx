import { MapContainer, TileLayer } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import * as S from './InteractiveMap.styles'

import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'

const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
})
L.Marker.prototype.options.icon = DefaultIcon

export const InteractiveMap = ({
  items = [],
  center = [41.3851, 2.1734], //Default center = Barcelona area
  zoom = 7,
  width = '100%',
  height = '100%',
  renderItemPopup
}) => {
  const validItems = items.filter(
    (item) => Array.isArray(item.coordinates) && item.coordinates.length === 2
  )

  const groupedByCoords = {}

  for (const item of validItems) {
    const [lon, lat] = item.coordinates
    const key = `${lon},${lat}`

    if (!groupedByCoords[key]) {
      groupedByCoords[key] = {
        coordinates: [lon, lat],
        items: []
      }
    }

    groupedByCoords[key].items.push(item)
  }

  const groupedItems = Object.values(groupedByCoords)

  const rawInitialCoordinates = groupedItems[0].coordinates
  const parsedInitialCoordinates = [
    rawInitialCoordinates[1],
    rawInitialCoordinates[0]
  ]

  return (
    <MapContainer
      center={parsedInitialCoordinates || center}
      zoom={zoom}
      style={{
        width,
        height,
        borderRadius: 'var(--radius-m)'
      }}
    >
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
      />

      {groupedItems.map((group) => {
        const [lon, lat] = group.coordinates
        const key = `${lon},${lat}`

        return (
          <S.StyledMarker key={key} position={[lat, lon]}>
            {(renderItemPopup || group.items[0]?.title) && (
              <S.StyledPopup>
                {renderItemPopup ? (
                  renderItemPopup(group.items)
                ) : (
                  <span>
                    {group.items.map((camper) => camper.title).join(', ')}
                  </span>
                )}
              </S.StyledPopup>
            )}
          </S.StyledMarker>
        )
      })}
    </MapContainer>
  )
}
