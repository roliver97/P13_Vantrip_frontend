import { useEffect, useRef, useState } from 'react'
import { getLocationsService } from '../../../../services/location/locationService'
import * as S from './LocationAutocompleteInput.styles'

export const LocationAutocompleteInput = ({
  id = 'location',
  name = 'location',
  value,
  onLocationChange,
  required = true
}) => {
  const [suggestions, setSuggestions] = useState([])
  const [showDropdown, setShowDropdown] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const skipNextSearchRef = useRef(false)

  const trimmedQuery = value?.trim() || ''
  const hasValidQuery = trimmedQuery.length >= 2

  useEffect(() => {
    if (skipNextSearchRef.current) {
      skipNextSearchRef.current = false
      return
    }

    if (!hasValidQuery || !isFocused) return

    const controller = new AbortController()
    const timer = setTimeout(async () => {
      try {
        const results = await getLocationsService(
          trimmedQuery,
          controller.signal
        )
        setSuggestions(results)
        setShowDropdown(true)
      } catch (err) {
        if (err.name !== 'AbortError') setSuggestions([])
      }
    }, 300)

    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [trimmedQuery, hasValidQuery, isFocused])

  const handleInputChange = (e) => {
    const hardcodedValue = e.target.value
    if (hardcodedValue.trim().length < 2) {
      setShowDropdown(false)
    }
    onLocationChange({
      inputValue: hardcodedValue,
      location: hardcodedValue,
      province: '',
      coordinates: null
    })
  }

  const handleSelect = (item) => {
    skipNextSearchRef.current = true
    onLocationChange({
      inputValue: item.label,
      location: item.location,
      province: '',
      coordinates: item.coordinates
    })
    setSuggestions([])
    setShowDropdown(false)
    setIsFocused(false)
  }

  return (
    <S.InputWrapper>
      <input
        id={id}
        name={name}
        type='text'
        value={value}
        onChange={handleInputChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        required={required}
        autoComplete='off'
      />
      {isFocused && showDropdown && hasValidQuery && suggestions.length > 0 && (
        <S.SuggestionsDropdown>
          {suggestions.map((item) => (
            <button
              key={item.id}
              type='button'
              onMouseDown={() => handleSelect(item)}
            >
              {item.label}
            </button>
          ))}
        </S.SuggestionsDropdown>
      )}
    </S.InputWrapper>
  )
}
