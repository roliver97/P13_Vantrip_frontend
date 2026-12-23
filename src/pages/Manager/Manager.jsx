import { useState } from 'react'
import { PageContainer } from '../../components/ui/common/PageContainer/PageContainer'
import { ManageCampersStatus } from './Campers/ManageCampersStatus/ManageCampersStatus'
import { ManageBookingsStatus } from './Bookings/ManageBookingsStatus/ManageBookingsStatus'
import * as S from './Manager.styles'
import { useTranslation } from 'react-i18next'

const CATEGORIES = ['campers', 'bookings']

const CATEGORY_VIEWS = {
  campers: <ManageCampersStatus />,
  bookings: <ManageBookingsStatus />
}

export const Manager = () => {
  const { t } = useTranslation()
  const [activeCategory, setActiveCategory] = useState('campers')
  return (
    <PageContainer>
      <S.PageContentContainer>
        <S.CategoriesContainer>
          {CATEGORIES.map((category) => (
            <S.CategoryButton
              key={category}
              type='button'
              $active={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {t(`manager.categories.${category}`)}
            </S.CategoryButton>
          ))}
        </S.CategoriesContainer>

        {CATEGORY_VIEWS[activeCategory]}
      </S.PageContentContainer>
    </PageContainer>
  )
}
