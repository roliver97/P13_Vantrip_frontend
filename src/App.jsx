import { Route, Routes } from 'react-router-dom'
import { MainLayout } from './components/layout/MainLayout/MainLayout'
import { Home } from './pages/Home/Home'
import { useEffect } from 'react'
import { initializeOptions } from './utils/initializeOptions'
import { Camper } from './pages/Camper/Camper'
import { ScrollToTopOnPathChange } from './utils/ScrollToTop/ScrollToTopOnPathChange'
import { Profile } from './pages/Profile/Profile'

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
        </Routes>
      </MainLayout>
    </>
  )
}

export default App
