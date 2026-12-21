import * as S from './ValuesTimeline.styles'
import searchIcon from '../../../../assets/icons/search_icon_lighter.svg'
import camperLogo from '../../../../assets/icons/vantrip_logo_lighter.svg'
import agreementIcon from '../../../../assets/icons/agreement_icon_lighter.svg'
import smileyIcon from '../../../../assets/icons/smiley_icon_lighter.svg'

export const ValuesTimeline = () => {
  return (
    <S.TimelineWrapper aria-hidden='true'>
      <S.Track>
        <S.Pulse />
      </S.Track>

      <S.Nodes>
        <S.Node>
          <img src={searchIcon} alt='' />
        </S.Node>

        <S.Node>
          <img src={camperLogo} alt='' />
        </S.Node>

        <S.Node>
          <img src={agreementIcon} alt='' />
        </S.Node>

        <S.Node>
          <img src={smileyIcon} alt='' />
        </S.Node>
      </S.Nodes>
    </S.TimelineWrapper>
  )
}
