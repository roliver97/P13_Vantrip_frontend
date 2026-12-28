import { PageContainer } from '../../components/ui/common/PageContainer/PageContainer'
import * as S from './AboutUs.styles'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ValuesTimeline } from './components/ValuesTimeline/ValuesTimeline'

const VALUES = ['trust', 'freedom', 'clarity']

export const AboutUs = () => {
  const { t } = useTranslation()

  return (
    <PageContainer>
      <S.ValuesList>
        <S.AboutHeader>
          <h1>{t('pages.aboutUs.title')}</h1>
          <p>{t('pages.aboutUs.subtitle')}</p>
        </S.AboutHeader>

        <S.MissionCard>
          <h2>{t('pages.aboutUs.mission.title')}</h2>
          <p>{t('pages.aboutUs.mission.desc')}</p>
        </S.MissionCard>

        <S.ValuesGrid>
          {VALUES.map((value) => (
            <S.ValueCard key={value}>
              <h3>{t(`pages.aboutUs.values.${value}.title`)}</h3>
              <p>{t(`pages.aboutUs.values.${value}.desc`)}</p>
            </S.ValueCard>
          ))}
        </S.ValuesGrid>

        <ValuesTimeline />

        <S.CtaBar forwardedAs={Link} to='/'>
          {t('pages.aboutUs.cta')}
        </S.CtaBar>
      </S.ValuesList>
    </PageContainer>
  )
}
