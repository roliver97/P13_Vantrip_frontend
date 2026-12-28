import { PageContainer } from '../../components/ui/common/PageContainer/PageContainer'
import * as S from './HowItWorks.styles'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const STEPS = ['search', 'box', 'pickup', 'return']

export const HowItWorks = () => {
  const { t } = useTranslation()

  return (
    <PageContainer>
      <S.StepsList>
        <S.HowItWorksHeader>
          <h1>{t('pages.howItWorks.title')}</h1>
          <p>{t('pages.howItWorks.subtitle')}</p>
        </S.HowItWorksHeader>

        <S.StepsGrid>
          {STEPS.map((step, index) => (
            <S.StepCard key={step}>
              <span>0{index + 1}</span>
              <h2>{t(`pages.howItWorks.steps.${step}.title`)}</h2>
              <p>{t(`pages.howItWorks.steps.${step}.desc`)}</p>
            </S.StepCard>
          ))}
        </S.StepsGrid>

        <S.CtaBar forwardedAs={Link} to='/'>
          {t('pages.howItWorks.cta')}
        </S.CtaBar>
      </S.StepsList>
    </PageContainer>
  )
}
