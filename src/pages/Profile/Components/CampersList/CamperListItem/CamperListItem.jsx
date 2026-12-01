import * as S from './CamperListItem.styles'

export const CamperListItem = ({ camper, camperImageSrc }) => {
  return (
    <S.ListVan key={camper._id || camper.id}>
      <S.VanImgWrapper>
        <S.VanImg src={camperImageSrc} alt={camper.title || 'Camper'} />
      </S.VanImgWrapper>
      <S.VanContentWrapper>
        <S.VanTitle>{camper.title}</S.VanTitle>
        <div>{camper.title}</div>
        <div>{camper.title}</div>
        <div>{camper.title}</div>
      </S.VanContentWrapper>
    </S.ListVan>
  )
}
