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
