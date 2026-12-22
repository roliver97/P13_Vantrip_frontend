import { useEffect } from 'react'
import { PageContainer } from '../../components/ui/common/PageContainer/PageContainer'
import { Spinner } from '../../components/ui/common/Spinner/Spinner'
import { ErrorModal } from '../../components/ui/common/ErrorModal/ErrorModal'
import { useFetch } from '../../hooks/useFetch'
import { useAuthContext } from '../../hooks/useAuthContext'
import { getMyBookings } from '../../services/bookings/bookingsService'

export const MyBookings = () => {
  const { data, loading, error, executeFetch } = useFetch()
  const { token } = useAuthContext()

  useEffect(() => {
    executeFetch(() => getMyBookings(token))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  const bookings = data?.bookings ?? []

  if (loading) return <Spinner />

  return (
    <PageContainer>
      <h1>Mis reservas</h1>

      {error && (
        <ErrorModal
          message={error}
          onRetry={() => executeFetch(() => getMyBookings(token))}
        />
      )}

      {!error && bookings.length === 0 && (
        <p>Encara no tens cap reserva feta.</p>
      )}

      {bookings.length > 0 && (
        <ul>
          {bookings.map((booking) => (
            <li key={booking._id}>
              <strong>{booking.camper?.title || 'Camper'}</strong>
              <span>
                {' '}
                — {booking.startDate} → {booking.endDate} ({booking.status})
              </span>
            </li>
          ))}
        </ul>
      )}
    </PageContainer>
  )
}
