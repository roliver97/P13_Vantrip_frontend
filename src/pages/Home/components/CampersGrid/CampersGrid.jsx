import { useTranslation } from 'react-i18next'
import * as S from './CampersGrid.styles'
import { VanCardItem } from './VanCard/VanCard'
import { Spinner } from '../../../../components/ui/common/Spinner/Spinner'
import { ErrorModal } from '../../../../components/ui/common/ErrorModal/ErrorModal'

export const CampersGrid = ({ fetchData, filters, onClear, onRetryFetch }) => {
  const { t } = useTranslation()
  const { data, loading, error } = fetchData

  const campersList = data?.campers || []

  if (error)
    return (
      <ErrorModal
        message={`Error on fetch - ${error}`}
        onRetry={onRetryFetch}
      />
    )

  return (
    <S.GridSection id='campers'>
      {loading ? (
        <Spinner message={t('pages.home.campersGrid.spinnerMsg')} />
      ) : campersList.length > 0 ? (
        <S.Grid>
          {campersList.map((van) => (
            <VanCardItem key={van._id} van={van} filters={filters} t={t} />
          ))}
        </S.Grid>
      ) : (
        <ErrorModal
          onRetry={onClear}
          buttonCTA={t('pages.home.campersGrid.errorButtonCTA')}
        >
          <p>🔍 {t('pages.home.campersGrid.errorMsg')}</p>
          <S.GridErrorSpan>
            {t('pages.home.campersGrid.errorCTA')}
          </S.GridErrorSpan>
        </ErrorModal>
      )}
    </S.GridSection>
  )
}
