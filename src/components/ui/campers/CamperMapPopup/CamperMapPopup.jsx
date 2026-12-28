import { Link } from 'react-router-dom'
import { ItemsSlider } from '../../common/ItemsSlider/ItemsSlider'
import defaultImageError from '../../../../assets/images/default_van_error_1.jpg'
import * as S from './CamperMapPopup.styles'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { VanOwnerLink } from '../../common/VanOwnerLink/VanOwnerLink'

const CURRENCY_SYMBOLS = {
  eur: '€',
  usd: '$',
  gbp: '£'
}

export const CamperMapPopup = ({
  campers = [],
  showVanOwner = false,
  onFocusCamper
}) => {
  const [localIndex, setLocalIndex] = useState(0)
  const { t } = useTranslation()

  const currentCurrency = localStorage.getItem('vantrip_currency') || 'eur'
  const currencySymbol = CURRENCY_SYMBOLS[currentCurrency] ?? '€'

  const safeIndex = localIndex % campers.length
  const currentCamper = campers[safeIndex]

  useEffect(() => {
    if (!currentCamper) return
    onFocusCamper?.(currentCamper)
  }, [currentCamper, onFocusCamper])

  useEffect(() => {
    return () => {
      onFocusCamper?.(null)
    }
  }, [onFocusCamper])

  if (!campers.length) return null

  const handleUpdateLocalIndex = (index) => {
    setLocalIndex(index)
  }

  return (
    <S.PopupContent>
      <ItemsSlider
        items={campers}
        variant={'campersMapPopup'}
        itemsAreImages={false}
        externalCurrentIndex={localIndex}
        onIndexChange={handleUpdateLocalIndex}
        renderItem={(camper) => {
          const camperImages = camper.images?.length
            ? camper.images
            : [defaultImageError]

          return (
            <div>
              <S.IndexCount>
                Camper {safeIndex + 1} / {campers.length}{' '}
                {t(
                  'common.components.interactiveMap.camperMapPopup.indexCountPreposition'
                )}{' '}
                {currentCamper.location}
              </S.IndexCount>
              <ItemsSlider items={camperImages} itemsAreImages={true} />
              <S.InfoWrapper>
                <S.TextWrapper>
                  <h4>{camper.title}</h4>
                  <p>
                    {camper.defaultPricePerDay}
                    {currencySymbol}{' '}
                    {t(
                      'common.components.interactiveMap.camperMapPopup.priceSuffix'
                    )}
                  </p>
                </S.TextWrapper>
                <S.LinksWrapper>
                  <Link to={`/campers/${camper._id}`}>
                    {t(
                      'common.components.interactiveMap.camperMapPopup.linkCTA'
                    )}
                  </Link>

                  {showVanOwner && <VanOwnerLink camper={camper} />}
                </S.LinksWrapper>
              </S.InfoWrapper>
            </div>
          )
        }}
      />
    </S.PopupContent>
  )
}
