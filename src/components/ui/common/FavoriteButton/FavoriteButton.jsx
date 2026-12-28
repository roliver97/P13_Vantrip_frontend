import { useState } from 'react'
import { useAuthContext } from '../../../../hooks/useAuthContext'
import * as S from './FavoriteButton.styles'

import filledHeartIcon from '../../../../assets/icons/heart-icon.svg'
import emptyHeartIcon from '../../../../assets/icons/empty-heart-icon.svg'

export const FavoriteButton = ({ camperId, className }) => {
  const { user, isAuthenticated, toggleFavorite } = useAuthContext()
  const [isToggling, setIsToggling] = useState(false)

  if (!isAuthenticated) return null

  const isAlreadyFavorite = Boolean(
    user?.favorites?.some(
      (fav) => (fav?._id || fav)?.toString() === camperId?.toString()
    )
  )

  const handleClick = async (event) => {
    event.preventDefault()
    event.stopPropagation()

    if (isToggling || !camperId) return

    try {
      setIsToggling(true)
      await toggleFavorite(camperId)
    } catch (error) {
      console.error('Error toggling favorite:', error)
    } finally {
      setIsToggling(false)
    }
  }

  const ariaLabel = isAlreadyFavorite
    ? 'Remove from favorites'
    : 'Add to favorites'

  const iconSrc = isAlreadyFavorite ? filledHeartIcon : emptyHeartIcon

  return (
    <S.FavoriteButton
      type='button'
      onClick={handleClick}
      disabled={isToggling}
      className={className}
      aria-label={ariaLabel}
      aria-pressed={isAlreadyFavorite}
      title={ariaLabel}
    >
      <S.FavoriteIcon
        src={iconSrc}
        alt={isAlreadyFavorite ? `Filled heart icon` : `Empty heart icon`}
      />
    </S.FavoriteButton>
  )
}
