import { formatDate } from '../../../../utils/dateFormat'
import * as S from './Searchbox.styles'
import { useTranslation } from 'react-i18next'

export const SearchBox = ({
  onSubmit,
  onOpenCalendarModal,
  filters,
  setFilters
}) => {
  const { t, i18n } = useTranslation()

  const handleClear = (e, inputType) => {
    e.preventDefault()
    e.stopPropagation()

    if (inputType === 'term') {
      setFilters((prev) => ({
        ...prev,
        searchTerm: ''
      }))
    } else if (inputType === 'dates') {
      setFilters((prev) => ({
        ...prev,
        checkInFilter: null,
        checkOutFilter: null
      }))
    }
  }

  return (
    <S.SearchContainer direction='row'>
      <S.SearchForm onSubmit={onSubmit}>
        <S.InputsContainer>
          <S.TextInputWrapper>
            <S.TextInput
              type='text'
              placeholder={t('pages.home.searchBox.placeholder')}
              value={filters.searchTerm}
              onChange={(e) => {
                const searchTermValue = e.target.value
                setFilters((prev) => {
                  return { ...prev, searchTerm: searchTermValue }
                })
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  onSubmit(e)
                }
              }}
            />
            {filters.searchTerm && (
              <S.ClearButton
                variant='clear'
                type='button'
                onClick={(e) => handleClear(e, 'term')}
              >
                X
              </S.ClearButton>
            )}
          </S.TextInputWrapper>

          <S.DateSplitWrapper>
            <S.DateButton type='button' onClick={onOpenCalendarModal}>
              {!filters.checkInFilter ? (
                <div>
                  <p>📅 {t('pages.home.searchBox.btnTitle')}</p>
                </div>
              ) : (
                <div>
                  {t('pages.home.searchBox.btnSpanFrom')}
                  <span>
                    {formatDate(filters.checkInFilter, i18n.language)}
                  </span>
                  {t('pages.home.searchBox.btnSpanTo')}
                  <span>
                    {formatDate(filters.checkOutFilter, i18n.language)}
                  </span>
                  <S.ClearButton
                    variant='clear'
                    type='button'
                    onClick={(e) => {
                      handleClear(e, 'dates')
                    }}
                  >
                    X
                  </S.ClearButton>
                </div>
              )}
            </S.DateButton>
          </S.DateSplitWrapper>
        </S.InputsContainer>
        <S.SubmitButton fullWidth={true} type='submit'>
          {t('pages.home.searchBox.submitBtn')}
        </S.SubmitButton>
      </S.SearchForm>
    </S.SearchContainer>
  )
}
