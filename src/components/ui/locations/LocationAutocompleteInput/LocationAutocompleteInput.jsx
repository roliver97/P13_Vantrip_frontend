import { useCallback } from 'react'
import { getLocationsService } from '../../../../services/locations/locationsService'
import { AutocompleteInput } from '../../common/AutocompleteInput/AutocompleteInput'

export const LocationAutocompleteInput = ({
  id = 'location',
  name = 'location',
  value,
  onLocationChange,
  required = true
}) => {
  const fetchLocations = useCallback(
    (query, signal) => getLocationsService(query, signal),
    []
  )

  const handleTextChange = (nextValue) => {
    onLocationChange({
      inputValue: nextValue,
      location: nextValue,
      province: '',
      coordinates: null
    })
  }

  const handleSelectLocation = (item) => {
    onLocationChange({
      inputValue: item.label,
      location: item.location,
      province: '',
      coordinates: item.coordinates
    })
  }

  return (
    <AutocompleteInput
      id={id}
      name={name}
      value={value}
      onChange={handleTextChange}
      onSelect={handleSelectLocation}
      fetchSuggestions={fetchLocations}
      required={required}
    />
  )
}
