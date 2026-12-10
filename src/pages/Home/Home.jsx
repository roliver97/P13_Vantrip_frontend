import { useEffect, useState } from 'react'
import { SearchBox } from './components/Searchbox/Searchbox'
import { CampersGrid } from './components/CampersGrid/CampersGrid'
import { Hero } from './components/Hero/Hero'
import { PageContainer } from '../../components/ui/common/PageContainer/PageContainer'
import { getCampers } from '../../services/campers/campersService'
import { useFetch } from '../../hooks/useFetch'
import { handleScrollToSection } from '../../utils/scrollTo'
import { useLocation } from 'react-router-dom'
import { useOverlayContext } from '../../hooks/useOverlayContext'

export const Home = () => {
  const [filters, setFilters] = useState({
    searchTerm: '',
    checkInFilter: null,
    checkOutFilter: null
  })
  const [submittedFilters, setSubmittedFilters] = useState({
    searchTerm: '',
    checkInFilter: null,
    checkOutFilter: null
  })

  const { openCalendarModal } = useOverlayContext()

  const { data, loading, error, executeFetch } = useFetch(800)

  const currentLocation = useLocation()

  useEffect(() => {
    executeFetch(() => getCampers())
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    handleScrollToSection(e, currentLocation.pathname, 'campers')
    setSubmittedFilters(filters)
    await executeFetch(() => getCampers(filters))
  }

  const handleResetSearch = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    handleScrollToSection(e, currentLocation.pathname, 'campers')

    const resetFilters = {
      searchTerm: '',
      checkInFilter: null,
      checkOutFilter: null
    }

    // Complete Reset
    setFilters(resetFilters)
    setSubmittedFilters(resetFilters)
    await executeFetch(() => getCampers(resetFilters))
  }

  const handleOpenCalendar = () => {
    openCalendarModal({
      initialDates: {
        startDate: filters.checkInFilter,
        endDate: filters.checkOutFilter
      },
      onConfirm: (startDate, endDate) => {
        setFilters((prev) => ({
          ...prev,
          checkInFilter: startDate,
          checkOutFilter: endDate
        }))
      }
    })
  }

  return (
    <PageContainer>
      <Hero />

      <SearchBox
        filters={filters}
        setFilters={setFilters}
        onSubmit={handleSubmit}
        onOpenCalendarModal={handleOpenCalendar}
      />

      <CampersGrid
        fetchData={{ data, loading, error }}
        filters={submittedFilters}
        onClear={handleResetSearch}
        onRetryFetch={() => executeFetch(() => getCampers())}
      />
    </PageContainer>
  )
}
