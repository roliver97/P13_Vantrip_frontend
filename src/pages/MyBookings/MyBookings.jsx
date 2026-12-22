import { useEffect } from 'react'
import { PageContainer } from '../../components/ui/common/PageContainer/PageContainer'
import { Spinner } from '../../components/ui/common/Spinner/Spinner'
import { ErrorModal } from '../../components/ui/common/ErrorModal/ErrorModal'
import { useFetch } from '../../hooks/useFetch'
import { useAuthContext } from '../../hooks/useAuthContext'
import {
  cancelBooking,
  getMyBookings
} from '../../services/bookings/bookingsService'
import { BookingCard } from '../../components/ui/bookings/BookingCard/BookingCard'

export const MyBookings = () => {
  const { data, loading, error, executeFetch } = useFetch()
  const { executeFetch: executeCancelBookingFetch } = useFetch()
  const { token } = useAuthContext()

  useEffect(() => {
    executeFetch(() => getMyBookings(token))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  const handleCancelBooking = async (id) => {
    const result = await executeCancelBookingFetch(() =>
      cancelBooking(id, token)
    )
    if (result) {
      await executeFetch(() => getMyBookings(token))
    }
  }

  const bookings = data?.bookings ?? []

  console.log(data)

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

      {bookings.length > 0 &&
        bookings.map((booking) => (
          <BookingCard
            key={booking._id}
            booking={booking}
            onCancel={handleCancelBooking}
          />
        ))}
    </PageContainer>
  )
}
