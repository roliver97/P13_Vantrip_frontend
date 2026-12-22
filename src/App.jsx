import { Route, Routes } from 'react-router-dom'
import { MainLayout } from './components/layout/MainLayout/MainLayout'
import { Home } from './pages/Home/Home'
import { useEffect } from 'react'
import { initializeOptions } from './utils/initializeOptions'
import { Camper } from './pages/Camper/Camper'
import { ScrollToTopOnPathChange } from './utils/ScrollToTop/ScrollToTopOnPathChange'
import { Profile } from './pages/Profile/Profile'
import { Settings } from './pages/Settings/Settings'
import { CamperEditor } from './pages/CamperEditor/CamperEditor'
import { Favorites } from './pages/Favorites/Favorites'
import { Locations } from './pages/Locations/Locations'
import { HowItWorks } from './pages/HowItWorks/HowItWorks'
import { AboutUs } from './pages/AboutUs/AboutUs'
import { ManageCampersStatus } from './pages/ManageCampersStatus/ManageCampersStatus'
import { MyBookings } from './pages/MyBookings/MyBookings'
import { ProtectedRoute } from './components/routing/ProtectedRoute'

const App = () => {
  console.log('RENDER APP <App/>')

  useEffect(() => {
    initializeOptions()
  }, [])

  return (
    <>
      <MainLayout>
        <ScrollToTopOnPathChange />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/campers/:id' element={<Camper />} />
          <Route path='/users/:id' element={<Profile />} />
          <Route path='/locations' element={<Locations />} />
          <Route path='/how-it-works' element={<HowItWorks />} />
          <Route path='/about-us' element={<AboutUs />} />
          <Route
            path='/settings/:id'
            element={
              <ProtectedRoute>
                <Settings />
              </ProtectedRoute>
            }
          />
          <Route
            path='/create'
            element={
              <ProtectedRoute>
                <CamperEditor key='create' />
              </ProtectedRoute>
            }
          />
          {/* We use `key` to reset internal `useState`s. */}
          <Route
            path='/edit/:id'
            element={
              <ProtectedRoute>
                <CamperEditor key='edit' />
              </ProtectedRoute>
            }
          />
          <Route
            path='/favorites'
            element={
              <ProtectedRoute>
                <Favorites />
              </ProtectedRoute>
            }
          />
          <Route
            path='/campers-status'
            element={
              <ProtectedRoute adminsOnly={true}>
                <ManageCampersStatus />
              </ProtectedRoute>
            }
          />
          <Route
            path='/bookings/me'
            element={
              <ProtectedRoute>
                <MyBookings />
              </ProtectedRoute>
            }
          />
        </Routes>
      </MainLayout>
    </>
  )
}

export default App
