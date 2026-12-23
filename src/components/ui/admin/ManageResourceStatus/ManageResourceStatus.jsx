import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useAuthContext } from '../../../../hooks/useAuthContext'
import { useFetch } from '../../../../hooks/useFetch'
import { Spinner } from '../../common/Spinner/Spinner'
import { ErrorModal } from '../../common/ErrorModal/ErrorModal'
import * as S from './ManageResourceStatus.styles'

export const ManageResourceStatus = ({
  filters,
  initialFilter = 'pending',
  i18nPrefix,
  fetchItems,
  extractItems,
  updateStatus,
  renderList
}) => {
  const { t } = useTranslation()
  const { token } = useAuthContext()
  const { data, loading, error, executeFetch } = useFetch()
  const [statusFilter, setStatusFilter] = useState(initialFilter)

  useEffect(() => {
    if (!token) return
    executeFetch(() => fetchItems(token))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, fetchItems])

  const items = useMemo(() => extractItems(data) ?? [], [data, extractItems])

  const counts = useMemo(() => {
    return items.reduce(
      (acc, item) => {
        acc.all += 1
        acc[item.status] = (acc[item.status] || 0) + 1
        return acc
      },
      { all: 0 }
    )
  }, [items])

  const visibleItems = useMemo(() => {
    if (statusFilter === 'all') return items
    return items.filter((item) => item.status === statusFilter)
  }, [items, statusFilter])

  const handleStatusChange = async (itemId, statusPayload) => {
    const updated = await updateStatus(itemId, statusPayload, token)
    if (updated) {
      await executeFetch(() => fetchItems(token))
    }
  }

  if (loading) return <Spinner />
  if (error) {
    return (
      <ErrorModal
        message={error}
        onRetry={() => executeFetch(() => fetchItems(token))}
      />
    )
  }

  return (
    <>
      <S.FiltersContainer>
        <S.StatusFiltersWrapper>
          {filters.map((filter) => (
            <S.FilterButton
              key={filter}
              $active={statusFilter === filter}
              onClick={() => setStatusFilter(filter)}
            >
              <p>
                {t(`${i18nPrefix}.filters.${filter}`)}{' '}
                <S.FilterCountSpan>{counts[filter] || 0}</S.FilterCountSpan>
              </p>
            </S.FilterButton>
          ))}
        </S.StatusFiltersWrapper>

        <S.MobileFilterSelect
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          {filters.map((filter) => (
            <option key={filter} value={filter}>
              {t(`${i18nPrefix}.filters.${filter}`)} ({counts[filter] || 0})
            </option>
          ))}
        </S.MobileFilterSelect>
      </S.FiltersContainer>

      {renderList({
        items: visibleItems,
        onStatusChange: handleStatusChange,
        t
      })}
    </>
  )
}
