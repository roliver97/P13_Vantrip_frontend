import { useState } from 'react'
import { ModalLayout } from '../../ui/common/ModalLayout/ModalLayout'
import * as S from './LanguageModal.styles'
import { FlexContainer } from '../../ui/common/FlexContainer/FlexContainer'
import { DefaultButton } from '../../ui/common/DefaultButton/DefaultButton'
import i18n from '../../../config/i18n'
import { useTranslation } from 'react-i18next'
import { useOverlayContext } from '../../../hooks/useOverlayContext'

export const LanguageModal = () => {
  const { activeOverlay, closeOverlay } = useOverlayContext()
  const isOpen = activeOverlay === 'language'

  const [selectedLang, setSelectedLang] = useState(() => {
    return localStorage.getItem('vantrip_lang') || 'es'
  })
  const [selectedCurrency, setSelectedCurrency] = useState(() => {
    return localStorage.getItem('vantrip_currency') || 'eur'
  })

  const { t } = useTranslation()

  const handleApplySelection = () => {
    localStorage.setItem('vantrip_lang', selectedLang)
    localStorage.setItem('vantrip_currency', selectedCurrency)

    i18n.changeLanguage(selectedLang)

    closeOverlay()
  }

  return (
    <ModalLayout
      isOpen={isOpen}
      onClose={closeOverlay}
      title={t('common.modals.langModal.title')}
      autoHeight={true}
    >
      <FlexContainer>
        <p>{t('common.modals.langModal.subtitle')}</p>
        <S.CategoriesContainer>
          <FlexContainer>
            <label>{t('common.modals.langModal.langLabel')}</label>
            <select
              value={selectedLang}
              onChange={(e) => setSelectedLang(e.target.value)}
            >
              <option value='es'>Español</option>
              <option value='en'>English</option>
            </select>
          </FlexContainer>
          <FlexContainer>
            <label>{t('common.modals.langModal.currencyLabel')}</label>
            <select
              value={selectedCurrency}
              onChange={(e) => setSelectedCurrency(e.target.value)}
            >
              <option value='eur'>EUR (€)</option>
              <option value='usd'>USD ($)</option>
              <option value='gbp'>GBP (£)</option>
            </select>
          </FlexContainer>
        </S.CategoriesContainer>
        <DefaultButton onClick={handleApplySelection}>
          {t('common.modals.langModal.button')}
        </DefaultButton>
      </FlexContainer>
    </ModalLayout>
  )
}
