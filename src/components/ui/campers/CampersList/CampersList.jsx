import * as S from './CampersList.styles'
import { CamperListItem } from './CamperListItem/CamperListItem'
import { InteractiveMap } from '../../../../components/ui/common/InteractiveMap/InteractiveMap'
import { CamperMapPopup } from '../../../../components/ui/campers/CamperMapPopup/CamperMapPopup'

export const CampersList = ({
  campers = [],
  title,
  emptyMessage,
  showMap = false,
  showOwnerAvatar = false,
  showEditButton = false
}) => {
  const isListEmpty = campers.length <= 0

  return (
    <S.CampersList>
      {title && <S.ListTitle>{title}</S.ListTitle>}

      <S.ListContent $isListEmpty={isListEmpty}>
        {!isListEmpty
          ? campers.map((camper) => (
              <CamperListItem
                key={camper._id || camper.id}
                camper={camper}
                showOwnerAvatar={showOwnerAvatar}
                showEditButton={showEditButton}
              />
            ))
          : emptyMessage && (
              <p
                style={{
                  width: '100%'
                }}
              >
                {emptyMessage}
              </p>
            )}

        {showMap && campers.length > 0 && (
          <InteractiveMap
            items={campers}
            renderItemPopup={(groupedCampers) => (
              <CamperMapPopup campers={groupedCampers} />
            )}
          />
        )}
      </S.ListContent>
    </S.CampersList>
  )
}
