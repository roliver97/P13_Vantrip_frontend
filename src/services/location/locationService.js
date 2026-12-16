export const getLocationsService = async (query, signal) => {
  const trimmedQuery = query?.trim() || ''
  if (trimmedQuery.length < 2) return []

  const params = new URLSearchParams({
    q: trimmedQuery,
    limit: '5'
  })

  const response = await fetch(`https://photon.komoot.io/api/?${params}`, {
    signal
  })

  if (!response.ok) {
    throw new Error('Failed to fetch location suggestions')
  }

  const data = await response.json()
  const features = Array.isArray(data?.features) ? data.features : []

  console.log(features)

  return features
    .map((feature, index) => {
      const props = feature?.properties || {}
      const coords = feature?.geometry?.coordinates

      if ((props.countrycode || '').toUpperCase() !== 'ES') return null

      const lon = Number(coords?.[0])
      const lat = Number(coords?.[1])
      const hasValidCoords =
        Array.isArray(coords) &&
        coords.length === 2 &&
        Number.isFinite(lon) &&
        Number.isFinite(lat)

      const cityName = props.name || ''

      if (!cityName || !hasValidCoords) return null

      const state = props.state || ''
      const country = props.country || ''

      return {
        id: props.osm_id
          ? `${props.osm_type || 'osm'}-${props.osm_id}`
          : `${cityName}-${index}`,
        location: cityName,
        coordinates: [lon, lat],
        label: [cityName, state, country].filter(Boolean).join(', ')
      }
    })
    .filter(Boolean)
}
