import { PageContainer } from '../../components/ui/common/PageContainer/PageContainer'
import { InteractiveMap } from '../../components/ui/common/InteractiveMap/InteractiveMap'
import * as S from './Locations.styles'
import { useEffect, useState } from 'react'
import { getCampers } from '../../services/campers/campersService'
import { useFetch } from '../../hooks/useFetch'
import { CamperMapPopup } from '../../components/ui/campers/CamperMapPopup/CamperMapPopup'
import { Spinner } from '../../components/ui/common/Spinner/Spinner'
import { ErrorModal } from '../../components/ui/common/ErrorModal/ErrorModal'
import { useTranslation } from 'react-i18next'

const CURRENCY_SYMBOLS = {
  eur: '€',
  usd: '$',
  gbp: '£'
}

const currentCurrency = localStorage.getItem('vantrip_currency') || 'eur'
const currencySymbol = CURRENCY_SYMBOLS[currentCurrency] ?? '€'

const CAMPER_INFO_FIELDS = [
  { key: 'title', labelKey: 'pages.locations.camperInfoBox.labels.title' },
  { key: 'brand', labelKey: 'pages.locations.camperInfoBox.labels.brand' },
  {
    key: 'modelName',
    labelKey: 'pages.locations.camperInfoBox.labels.modelName'
  },
  {
    key: 'location',
    labelKey: 'pages.locations.camperInfoBox.labels.location'
  },
  {
    key: 'capacity',
    labelKey: 'pages.locations.camperInfoBox.labels.capacity',
    suffixKey: 'pages.locations.camperInfoBox.suffixes.capacity'
  },
  {
    key: 'defaultPricePerDay',
    labelKey: 'pages.locations.camperInfoBox.labels.defaultPricePerDay',
    suffix: currencySymbol
  }
]

export const Locations = () => {
  const { t } = useTranslation()
  const { data, loading, error, executeFetch } = useFetch(800)
  const [focusedCamper, setFocusedCamper] = useState(null)

  useEffect(() => {
    executeFetch(() => getCampers())
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const fetchedCampers = data?.campers

  if (loading) return <Spinner />
  if (error) {
    return (
      <ErrorModal
        message={error}
        onRetry={() => executeFetch(() => getCampers())}
      />
    )
  }

  return (
    <PageContainer>
      <S.PageContentContainer>
        <S.InfoWrapper>
          <h2>CAMPER INFO BOX</h2>

          {focusedCamper ? (
            <S.InfoContent>
              {CAMPER_INFO_FIELDS.map(
                ({ key, labelKey, suffix = '', suffixKey }) => {
                  let value = focusedCamper[key]

                  if (key === 'location') {
                    value = [focusedCamper.location, focusedCamper.province]
                      .filter(Boolean)
                      .join(', ')
                  }

                  if (value === undefined || value === null || value === '')
                    return null

                  const finalSuffix = suffixKey ? t(suffixKey) : suffix

                  return (
                    <S.InfoField key={key}>
                      <span>{t(labelKey)}:</span>
                      <strong>
                        {value} {finalSuffix}
                      </strong>
                    </S.InfoField>
                  )
                }
              )}
            </S.InfoContent>
          ) : (
            <S.InfoContent>
              <S.InfoField $variant={'emptyMsg'}>
                <strong>{t('pages.locations.camperInfoBox.emptyMsg')}</strong>
              </S.InfoField>
            </S.InfoContent>
          )}
        </S.InfoWrapper>
        <S.MapWrapper>
          <InteractiveMap
            items={fetchedCampers}
            onPopupClose={() => setFocusedCamper(null)}
            renderItemPopup={(groupedCampersBySameLocation) => (
              <CamperMapPopup
                campers={groupedCampersBySameLocation}
                showVanOwner={true}
                onFocusCamper={setFocusedCamper}
              />
            )}
          />
        </S.MapWrapper>
      </S.PageContentContainer>
    </PageContainer>
  )
}
