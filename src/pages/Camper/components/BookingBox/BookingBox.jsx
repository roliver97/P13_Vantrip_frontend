import * as S from './BookingBox.styles'
import { StepsNav } from './steps/Nav/StepsNav'
import { CalendarStep } from './steps/Calendar/CalendarStep'
import { DetailsStep } from './steps/Details/DetailsStep'
import { SummaryStep } from './steps/Summary/SummaryStep'
import { useTranslation } from 'react-i18next'
import { useCamperContext } from '../../../../hooks/useCamperContext'
import { useAuthContext } from '../../../../hooks/useAuthContext'
import { useOverlayContext } from '../../../../hooks/useOverlayContext'
import { DefaultButton } from '../../../../components/ui/common/DefaultButton/DefaultButton'

export const BookingBox = () => {
  const { t } = useTranslation()
  const { currentStep, goToStep } = useCamperContext()
  const { token } = useAuthContext()
  const { openAuthModal } = useOverlayContext()

  return (
    <S.BookingBoxContainer>
      <S.BookingWrapper $variant={'form'}>
        {!token ? (
          <S.NeedToLoginContainer>
            <p>{t('pages.camper.bookingBox.loginRequiredMsg')}</p>
            <DefaultButton type='button' onClick={() => openAuthModal()}>
              {t('common.modals.authModal.login')}
            </DefaultButton>
          </S.NeedToLoginContainer>
        ) : (
          <S.StepsContainer>
            <StepsNav />

            {currentStep === 1 && <CalendarStep onNext={() => goToStep(2)} />}

            {currentStep === 2 && (
              <DetailsStep
                onBack={() => goToStep(1)}
                onNext={() => goToStep(3)}
              />
            )}

            {currentStep === 3 && <SummaryStep onBack={() => goToStep(2)} />}
          </S.StepsContainer>
        )}
      </S.BookingWrapper>
    </S.BookingBoxContainer>
  )
}
