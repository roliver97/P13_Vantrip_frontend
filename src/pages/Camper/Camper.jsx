import { useEffect } from 'react'
import { PageContainer } from '../../components/ui/common/PageContainer/PageContainer'
import * as S from './Camper.styles'
import { BookingBox } from './components/BookingBox/BookingBox'
import { CamperDetails } from './components/CamperDetails/CamperDetails'
import { getCamper } from '../../services/campers/campersService'
import { useLocation, useParams } from 'react-router-dom'
import { Spinner } from '../../components/ui/common/Spinner/Spinner'
import { ErrorModal } from '../../components/ui/common/ErrorModal/ErrorModal'
import { useFetch } from '../../hooks/useFetch'
import { CamperProvider } from './context/CamperProvider'
import { useAuthContext } from '../../hooks/useAuthContext'

export const Camper = () => {
  const { id } = useParams()
  const { token } = useAuthContext()
  const location = useLocation()
  const { data, loading, error, executeFetch } = useFetch()

  useEffect(() => {
    executeFetch(() => getCamper(id, token))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  if (loading) return <Spinner />
  if (error) {
    return (
      <ErrorModal
        message={error}
        onRetry={() => executeFetch(() => getCamper(id))}
      />
    )
  }

  return (
    <PageContainer>
      <CamperProvider camper={data} initialFilters={location.state?.filters}>
        <S.PageContentContainer>
          <CamperDetails />
          <BookingBox />
        </S.PageContentContainer>
      </CamperProvider>
    </PageContainer>
  )
}
