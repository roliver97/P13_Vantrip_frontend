import { API_URL } from '../../utils/constants/constants'

export const getUser = async (id) => {
  try {
    const response = await fetch(`${API_URL}/users/${id}`)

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
  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/users/favorites/${camperId}`,
    {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  )

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Error updating favorites')
  }

  return data
}

export const updateUserProfileService = async (userId, formData, token) => {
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

  console.log(data)

  return data
}

export const updatePasswordService = async (
  { currentPassword, newPassword },
  token
) => {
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
}
