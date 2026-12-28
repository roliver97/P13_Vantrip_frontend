import { API_URL } from '../../utils/constants/constants'

export const getUser = async (id, token) => {
  try {
    const response = await fetch(`${API_URL}/users/${id}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {}
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(
        errorData.message || 'Error getting this user from the server'
      )
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error in getUser service:', error.message)
    throw error
  }
}

export const toggleFavoriteService = async (camperId, token) => {
  try {
    const response = await fetch(`${API_URL}/users/favorites/${camperId}`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`
      }
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Error updating favorites')
    }

    return data
  } catch (error) {
    console.error('Error in toggleFavoriteService service:', error.message)
    throw error
  }
}

export const updateUserProfileService = async (userId, formData, token) => {
  try {
    const res = await fetch(`${API_URL}/users/${userId}`, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`
      },
      body: formData
    })

    const data = await res.json()
    if (!res.ok) {
      throw new Error(data.message || 'Error updating profile')
    }

    return data
  } catch (error) {
    console.error('Error in updateUserProfileService service:', error.message)
    throw error
  }
}

export const updatePasswordService = async (
  { currentPassword, newPassword },
  token
) => {
  try {
    const response = await fetch(`${API_URL}/users/password`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ currentPassword, newPassword })
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Error updating password')
    }

    return data
  } catch (error) {
    console.error('Error in updatePasswordService service:', error.message)
    throw error
  }
}
