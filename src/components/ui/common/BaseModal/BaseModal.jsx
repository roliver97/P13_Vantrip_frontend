import * as S from './BaseModal.styles'

export const BaseModal = ({
  isOpen,
  onClose,
  title,
  zIndex,
  autoHeight = false,
  fullWidth = false,
  className,
  children
}) => {
  return (
    <S.ModalContainer
      className={className}
      $zIndex={zIndex}
      $isOpen={isOpen}
      $autoHeight={autoHeight}
      $fullWidth={fullWidth}
    >
      <S.CloseButton data-img-modal-close onClick={onClose}>
        X
      </S.CloseButton>

      {title && (
        <S.ModalHeader>
          <h2>{title}</h2>
        </S.ModalHeader>
      )}

      <S.ModalContent $autoHeight={autoHeight}>{children}</S.ModalContent>
    </S.ModalContainer>
  )
}
