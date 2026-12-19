import { PageContainer } from '../../components/ui/common/PageContainer/PageContainer'
import { InteractiveMap } from '../../components/ui/common/InteractiveMap/InteractiveMap'
import * as S from './Locations.styles'
import { useEffect } from 'react'
import { getCampers } from '../../services/campers/campersService'
import { useFetch } from '../../hooks/useFetch'
import { CamperMapPopup } from '../../components/ui/campers/CamperMapPopup/CamperMapPopup'
import { Spinner } from '../../components/ui/common/Spinner/Spinner'
import { ErrorModal } from '../../components/ui/common/ErrorModal/ErrorModal'

export const Locations = () => {
  const { data, loading, error, executeFetch } = useFetch(800)

  useEffect(() => {
    executeFetch(() => getCampers())
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  console.log(data?.campers)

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
        <S.MapWrapper>
          <InteractiveMap
            items={data.campers}
            renderItemPopup={(groupedCampersBySameLocation) => (
              <CamperMapPopup
                campers={groupedCampersBySameLocation}
                showVanOwner={true}
              />
            )}
          />
        </S.MapWrapper>
      </S.PageContentContainer>
    </PageContainer>
  )
}
