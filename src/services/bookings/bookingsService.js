import { API_URL } from '../../utils/constants/constants'

export const createBooking = async (payload, token) => {
  if (!token) {
    throw new Error('Missing auth token to create booking')
  }

  try {
    const response = await fetch(`${API_URL}/bookings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(payload)
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(
        errorData.message || 'Error posting this booking on server'
      )
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error in createBooking service:', error.message)
    throw error
  }
}

export const getCamperUnavailableDates = async (camper) => {
  const camperId = camper?._id
  if (!camperId) {
    throw new Error('Missing camper for availability check')
  }

  try {
    const response = await fetch(
      `${API_URL}/bookings/camper/${camperId}/availability`
    )

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(
        errorData.message ||
          'Error getting unavailable dates of this van from the server'
      )
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error in getCamperUnavailableDates service:', error.message)
    throw error
  }
}

export const getMyBookings = async (token) => {
  if (!token) {
    throw new Error('Missing auth token to fetch bookings')
  }

  try {
    const response = await fetch(`${API_URL}/bookings/me`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`
      }
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(
        errorData.message || 'Error getting your bookings from the server'
      )
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error in getMyBookings service:', error.message)
    throw error
  }
}

export const cancelBooking = async (bookingId, token) => {
  if (!bookingId) {
    throw new Error('Missing bookingId to cancel booking')
  }
  if (!token) {
    throw new Error('Missing auth token to cancel booking')
  }

  try {
    const response = await fetch(`${API_URL}/bookings/${bookingId}`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`
      }
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new Error(
        errorData.message || 'Error cancelling this booking on server'
      )
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error in cancelBooking service:', error.message)
    throw error
  }
}

export const getAllBookings = async (token) => {
  if (!token) {
    throw new Error('Missing auth token to get all bookings')
  }

  try {
    const response = await fetch(`${API_URL}/bookings`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`
      }
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new Error(
        errorData.message || 'Error getting all bookings from the server'
      )
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error in getAllBookings service:', error.message)
    throw error
  }
}

export const updateBookingStatusService = async (
  id,
  { status, rejectionReason = '' },
  token
) => {
  if (!id) {
    throw new Error('Missing bookingId to moderate booking')
  }
  if (!token) {
    throw new Error('Missing auth token to moderate booking')
  }

  try {
    const response = await fetch(`${API_URL}/bookings/${id}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ status, rejectionReason })
    })

    const data = await response.json()
    if (!response.ok) {
      throw new Error(data.message || 'Error moderating booking status')
    }

    return data
  } catch (error) {
    console.error('Error in moderateBooking service:', error.message)
    throw error
  }
}
