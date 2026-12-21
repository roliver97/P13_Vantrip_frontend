import { ItemsSlider } from '../../../../../components/ui/common/ItemsSlider/ItemsSlider'
import * as S from './CamperListItem.styles'
import personIcon from '../../../../../assets/icons/person_icon.svg'
import { VanOwnerLink } from '../../../common/VanOwnerLink/VanOwnerLink'
import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import { useOverlayContext } from '../../../../../hooks/useOverlayContext'

const STATUS_OPTIONS = [
  'approved',
  'pending',
  'rejected',
  'workshop',
  'discontinued'
]

export const CamperListItem = ({
  camper,
  showOwnerAvatar = false,
  showEditButton = false,
  showFavoriteButton = false,
  showStatus = false,
  showManageStatus = false,
  onStatusChange
}) => {
  const { openInputModal } = useOverlayContext()
  const [localStatus, setLocalStatus] = useState({
    status: camper.status,
    rejectionReason: camper.rejectionReason || ''
  })
  const { t } = useTranslation()
  const statusHasChanges =
    localStatus.status !== camper.status ||
    localStatus.rejectionReason !== (camper.rejectionReason || '')

  const handleStatusSubmit = () => {
    if (localStatus.status === 'rejected') {
      openInputModal({
        title: 'Motiu del rebuig',
        label: 'Explica per què rebutges aquesta camper:',
        placeholder: 'Ex: Falten fotos de l’interior...',
        initialValue: localStatus.rejectionReason,
        inputType: 'textarea',
        onModalSubmit: (payload) => {
          const updatedStatus = {
            ...localStatus,
            rejectionReason: payload
          }
          setLocalStatus(updatedStatus)
          onStatusChange?.(camper._id, updatedStatus)
        }
      })
      return
    }

    onStatusChange?.(camper._id, localStatus)
  }

  return (
    <S.VanCard $fixedFlexDirection={Boolean(showStatus)}>
      <S.VanLink
        to={
          camper.status === 'approved'
            ? `/campers/${camper._id}`
            : `/edit/${camper._id}`
        }
      >
        <S.VanImgWrapper>
          <ItemsSlider items={camper.images} />
        </S.VanImgWrapper>
        <S.VanContentWrapper>
          <div>
            <S.VanTitle>{camper.title}</S.VanTitle>
          </div>
          <div>
            <p>
              {camper.brand} - {camper.modelName}
            </p>
          </div>
          <div>
            <div>
              <p>{camper.capacity}</p>
              <img src={personIcon} alt='Capacity' />
            </div>
            -{' '}
            <div>
              <p>{camper.location}</p>
            </div>
          </div>
        </S.VanContentWrapper>
      </S.VanLink>

      {camper.owner &&
        (showFavoriteButton || showOwnerAvatar || showEditButton) && (
          <S.VanOptionsWrapper>
            {showFavoriteButton && (
              <S.VanFavoriteButton camperId={camper._id} />
            )}
            {showEditButton && (
              <S.VanEditButton linkTo={`/edit/${camper._id}`} />
            )}
            {showOwnerAvatar && <VanOwnerLink camper={camper} />}
          </S.VanOptionsWrapper>
        )}

      {showStatus && (
        <S.VanStatusOptionsWrapper>
          <S.StatusSelect
            $variant={camper.status}
            disabled={true}
            $disabled={true}
          >
            <option>{t(`manageCampersStatus.filters.${camper.status}`)}</option>
          </S.StatusSelect>
        </S.VanStatusOptionsWrapper>
      )}

      {showManageStatus && (
        <S.VanStatusOptionsWrapper>
          <S.StatusSelect
            value={localStatus.status}
            $variant={localStatus.status}
            onChange={(e) =>
              setLocalStatus((prev) => ({ ...prev, status: e.target.value }))
            }
          >
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {t(`manageCampersStatus.filters.${status}`)}
              </option>
            ))}
          </S.StatusSelect>

          {statusHasChanges && (
            <S.SubmitStatusButton
              type='button'
              disabled={!statusHasChanges}
              onClick={handleStatusSubmit}
            >
              SEND
            </S.SubmitStatusButton>
          )}
        </S.VanStatusOptionsWrapper>
      )}
    </S.VanCard>
  )
}
