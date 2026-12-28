import * as S from './CampersList.styles'
import { CamperListItem } from './CamperListItem/CamperListItem'
import { InteractiveMap } from '../../../../components/ui/common/InteractiveMap/InteractiveMap'
import { CamperMapPopup } from '../../../../components/ui/campers/CamperMapPopup/CamperMapPopup'
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'

export const CampersList = ({
  campers = [],
  title,
  emptyMessage,
  showMap = false,
  showOwnerAvatar = false,
  showEditButton = false,
  showFavoriteButton = false,
  showStatus = false,
  showManageStatus = false,
  onStatusChange
}) => {
  const { t } = useTranslation()
  const [query, setQuery] = useState('')

  const filteredCampers = useMemo(() => {
    const formattedQuery = query.trim().toLowerCase()
    if (!formattedQuery) return campers

    return campers.filter((camper) => {
      const searchableText = [
        camper.title,
        camper.brand,
        camper.modelName,
        camper.location
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()

      return searchableText.includes(formattedQuery)
    })
  }, [campers, query])

  const hasInitialCampers = campers.length > 0
  const hasFilteredCampers = filteredCampers.length > 0
  const isListEmpty = !hasFilteredCampers || !hasInitialCampers

  return (
    <S.CampersList>
      <S.ListHeader>{title && <S.ListTitle>{title}</S.ListTitle>}</S.ListHeader>

      <S.ListContent $isListEmpty={isListEmpty}>
        {hasInitialCampers ? (
          <>
            <S.InputField>
              <input
                type='search'
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t(
                  'campersList.searchInput.defaultCampersPlaceholder'
                )}
                aria-label='Filter campers input'
              />
            </S.InputField>

            {hasFilteredCampers ? (
              filteredCampers.map((camper) => (
                <CamperListItem
                  key={camper._id || camper.id}
                  camper={camper}
                  showOwnerAvatar={showOwnerAvatar}
                  showEditButton={showEditButton}
                  showFavoriteButton={showFavoriteButton}
                  showManageStatus={showManageStatus}
                  showStatus={showStatus}
                  onStatusChange={onStatusChange}
                />
              ))
            ) : (
              <p style={{ width: '100%', height: '100%', flex: 1 }}>
                {t('pages.profile.campersList.searchInput.emptyListMsg')}
              </p>
            )}

            {showMap && hasFilteredCampers && (
              <InteractiveMap
                items={filteredCampers}
                renderItemPopup={(groupedCampers) => (
                  <CamperMapPopup campers={groupedCampers} />
                )}
              />
            )}
          </>
        ) : (
          emptyMessage && <p style={{ width: '100%' }}>{emptyMessage}</p>
        )}
      </S.ListContent>
    </S.CampersList>
  )
}
