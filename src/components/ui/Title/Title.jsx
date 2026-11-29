import * as S from './Title.styles'

export const TitleComponent = ({ variant, fontSize, children, className }) => {
  return (
    <S.TitleStyled
      className={className}
      $variant={variant}
      $fontSize={fontSize}
    >
      {children}
    </S.TitleStyled>
  )
}
