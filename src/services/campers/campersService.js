import { API_URL } from '../../utils/constants/constants'

export const getCampers = async (filters = {}, token = null) => {
  try {
    const params = new URLSearchParams()

    if (filters.searchTerm) params.append('query', filters.searchTerm)
    if (filters.checkIn) params.append('startDate', filters.checkIn)
    if (filters.checkOut) params.append('endDate', filters.checkOut)
    if (filters.location) params.append('location', filters.location)
    if (filters.capacity) params.append('capacity', filters.capacity)

    const headers = {}
    if (token) headers.Authorization = `Bearer ${token}`

    const response = await fetch(`${API_URL}/campers?${params.toString()}`, {
      headers
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.message || 'Error loading vans from the server')
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error in getCampers service:', error.message)
    throw error
  }
}

export const getCamper = async (id, token = null) => {
  try {
    const headers = {}
    if (token) headers.Authorization = `Bearer ${token}`

    const response = await fetch(`${API_URL}/campers/${id}`, {
      headers
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(
        errorData.message || 'Error getting this van from the server'
      )
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error in getCamper service:', error.message)
    throw error
  }
}

export const createCamperService = async (formData, token) => {
  try {
    const response = await fetch(`${API_URL}/campers`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`
      },
      body: formData
    })

    const data = await response.json()
    if (!response.ok) {
      throw new Error(data.message || 'Error creating camper')
    }

    return data.camper
  } catch (error) {
    console.error('Error in createCamper service:', error.message)
    throw error
  }
}

export const updateCamperService = async (id, formData, token) => {
  try {
    const response = await fetch(`${API_URL}/campers/${id}`, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`
      },
      body: formData
    })

    const data = await response.json()
    if (!response.ok) {
      throw new Error(data.message || 'Error updating camper')
    }

    return data.camper
  } catch (error) {
    console.error('Error in updateCamper service:', error.message)
    throw error
  }
}

export const updateCamperStatusService = async (
  id,
  { status, rejectionReason = '' },
  token
) => {
  try {
    const response = await fetch(`${API_URL}/campers/${id}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ status, rejectionReason })
    })

    const data = await response.json()
    if (!response.ok) {
      throw new Error(data.message || 'Error updating camper status')
    }

    return data
  } catch (error) {
    console.error('Error in updateCamperStatus service:', error.message)
    throw error
  }
}

export const deleteCamperService = async (id, token) => {
  try {
    const response = await fetch(`${API_URL}/campers/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`
      }
    })

    const data = await response.json()
    if (!response.ok) {
      throw new Error(data.message || 'Error deleting camper')
    }

    return data
  } catch (error) {
    console.error('Error in deleteCamper service:', error.message)
    throw error
  }
}

export const deleteCamperImageService = async (id, imageUrl, token) => {
  try {
    const response = await fetch(`${API_URL}/campers/${id}/images`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ imageUrl })
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Error deleting image')
    }

    return data
  } catch (error) {
    console.error('Error in deleteCamperImage service:', error)
    throw error
  }
}
