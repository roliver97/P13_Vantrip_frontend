import { useTranslation } from 'react-i18next'
import { useAuthContext } from '../../hooks/useAuthContext'
import { useFetch } from '../../hooks/useFetch'
import {
  getCampers,
  updateCamperStatusService
} from '../../services/campers/campersService'
import { useEffect, useMemo, useState } from 'react'
import { Spinner } from '../../components/ui/common/Spinner/Spinner'
import { ErrorModal } from '../../components/ui/common/ErrorModal/ErrorModal'
import { PageContainer } from '../../components/ui/common/PageContainer/PageContainer'
import * as S from './ManageCamperStatus.styles'
import { CampersList } from '../../components/ui/campers/CampersList/CampersList'

const FILTERS = [
  'all',
  'pending',
  'rejected',
  'workshop',
  'discontinued',
  'approved'
]

export const ManageCampersStatus = () => {
  const { t } = useTranslation()
  const { token } = useAuthContext()
  const { data, loading, error, executeFetch } = useFetch()
  const [statusFilter, setStatusFilter] = useState('pending') // 'all' | 'pending' | 'approved' | ...

  useEffect(() => {
    if (!token) return
    executeFetch(() => getCampers({}, token))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  const counts = useMemo(() => {
    const campers = data?.campers ?? []
    return campers.reduce(
      (acc, camper) => {
        acc.all += 1
        acc[camper.status] = (acc[camper.status] || 0) + 1
        return acc
      },
      { all: 0 }
    )
  }, [data?.campers])

  const visibleCampers = useMemo(() => {
    const campers = data?.campers ?? []
    if (statusFilter === 'all') return campers

    return campers.filter((camper) => camper.status === statusFilter)
  }, [data?.campers, statusFilter])

  const handleStatusChange = async (camperId, statusPayload) => {
    const updated = await updateCamperStatusService(
      camperId,
      statusPayload,
      token
    )
    if (updated) {
      executeFetch(() => getCampers({}, token))
    }
  }

  if (loading) return <Spinner />
  if (error) {
    return (
      <ErrorModal
        message={error}
        onRetry={() => executeFetch(() => getCampers({}, token))}
      />
    )
  }

  return (
    <PageContainer>
      <S.PageContentContainer>
        <S.StatusFiltersContainer>
          {FILTERS.map((filter) => {
            return (
              <S.FilterButton
                key={filter}
                $active={statusFilter === filter}
                onClick={() => setStatusFilter(filter)}
              >
                <p>
                  {t(`manageCampersStatus.filters.${filter}`)}{' '}
                  <S.FilterCountSpan>{counts[filter] || 0}</S.FilterCountSpan>
                </p>
              </S.FilterButton>
            )
          })}
        </S.StatusFiltersContainer>

        <S.MobileFilterSelect
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          {FILTERS.map((filter) => (
            <option key={filter} value={filter}>
              {t(`manageCampersStatus.filters.${filter}`)} (
              {counts[filter] || 0})
            </option>
          ))}
        </S.MobileFilterSelect>

        <CampersList
          campers={visibleCampers}
          title={t('manageCampersStatus.campersList.title')}
          emptyMessage={t('manageCampersStatus.campersList.emptyMessage')}
          showManageStatus={true}
          onStatusChange={handleStatusChange}
        />
      </S.PageContentContainer>
    </PageContainer>
  )
}
