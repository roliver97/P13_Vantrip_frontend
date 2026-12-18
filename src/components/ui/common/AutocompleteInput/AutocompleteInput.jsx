import { useEffect, useRef, useState } from 'react'
import * as S from './AutocompleteInput.styles'

export const AutocompleteInput = ({
  id,
  name,
  value = '',
  onChange,
  onSelect,
  fetchSuggestions,
  getOptionKey = (item) => item.id,
  getOptionLabel = (item) => item.label,
  minChars = 2,
  debounceMs = 300,
  required = false,
  placeholder,
  disabled = false
}) => {
  const [suggestions, setSuggestions] = useState([])
  const [showDropdown, setShowDropdown] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const skipNextSearchRef = useRef(false)

  const trimmedQuery = value.trim()
  const hasValidQuery = trimmedQuery.length >= minChars

  useEffect(() => {
    if (skipNextSearchRef.current) {
      skipNextSearchRef.current = false
      return
    }

    if (!hasValidQuery || !isFocused || !fetchSuggestions || disabled) return

    const controller = new AbortController()
    const timer = setTimeout(async () => {
      try {
        const results = await fetchSuggestions(trimmedQuery, controller.signal)
        setSuggestions(Array.isArray(results) ? results : [])
        setShowDropdown(true)
      } catch (err) {
        if (err?.name !== 'AbortError') setSuggestions([])
      }
    }, debounceMs)

    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [
    trimmedQuery,
    hasValidQuery,
    isFocused,
    fetchSuggestions,
    debounceMs,
    disabled
  ])

  const handleInputChange = (e) => {
    const nextValue = e.target.value
    if (nextValue.trim().length < minChars) {
      setShowDropdown(false)
    }
    onChange?.(nextValue)
  }

  const handleSelectItem = (item) => {
    skipNextSearchRef.current = true
    setSuggestions([])
    setShowDropdown(false)
    setIsFocused(false)
    onSelect?.(item)
  }

  return (
    <S.InputWrapper>
      <input
        id={id}
        name={name}
        type='text'
        value={value}
        placeholder={placeholder}
        disabled={disabled}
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
              key={getOptionKey(item)}
              type='button'
              onMouseDown={(e) => {
                e.preventDefault()
                handleSelectItem(item)
              }}
            >
              {getOptionLabel(item)}
            </button>
          ))}
        </S.SuggestionsDropdown>
      )}
    </S.InputWrapper>
  )
}
