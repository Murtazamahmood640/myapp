import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Index from './pages/Index'
import About from './pages/about'
import Navbar from './components/Navbar'
const App = () => {
  return (
   <>
   <Navbar/>
    <Routes>
    <Route  path='/' element = {<Index/>} />
    <Route  path='/about-us' element = {<About/>} />

    </Routes>
   </>
  )
}

export default App