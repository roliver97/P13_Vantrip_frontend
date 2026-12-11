import { Route, Routes } from 'react-router-dom'
import { MainLayout } from './components/layout/MainLayout/MainLayout'
import { Home } from './pages/Home/Home'
import { useEffect } from 'react'
import { initializeOptions } from './utils/initializeOptions'
import { Camper } from './pages/Camper/Camper'
import { ScrollToTopOnPathChange } from './utils/ScrollToTop/ScrollToTopOnPathChange'
import { Profile } from './pages/Profile/Profile'
import { Settings } from './pages/Settings/Settings'
import { CreateCamper } from './pages/CreateCamper/CreateCamper'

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
          <Route path='/settings/:id' element={<Settings />} />
          <Route path='/create' element={<CreateCamper />} />
        </Routes>
      </MainLayout>
    </>
  )
}

export default App
