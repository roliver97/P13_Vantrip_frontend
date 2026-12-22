import { API_URL } from '../../utils/constants/constants'

export const createBooking = async (payload) => {
  try {
    const response = await fetch(`${API_URL}/bookings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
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
