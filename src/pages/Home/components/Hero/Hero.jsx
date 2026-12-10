import { useTranslation } from 'react-i18next'
import * as S from './Hero.styles'
import { SpanComponent } from '../../../../components/ui/common/Span/Span'

export const Hero = () => {
  const { t } = useTranslation()

  return (
    <S.HeroSection id='hero'>
      <S.HeroTitle fontSize={'2.8rem'}>
        <div>
          {t('hero.title1')}{' '}
          <SpanComponent variant={'light'}>van </SpanComponent>
        </div>
        <div>
          {t('hero.title2')}{' '}
          <SpanComponent variant={'light'}>trip</SpanComponent>
        </div>
      </S.HeroTitle>
    </S.HeroSection>
  )
}
