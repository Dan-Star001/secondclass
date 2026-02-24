import React from 'react'
import NewSection from './components/NewSection'
import Navbar from './components/Navbar'
// import Footer from './components/Footer'
import Card from './components/Card'
import { Route, Routes } from 'react-router-dom'
import About from "./pages/About";
import Herosection from './pages/Herosection'
import Contact from './pages/Contact'
import Services from './pages/Services'
import Api from './components/Api'
import Forms from './pages/Forms'

// import Hero from './components/Hero'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Herosection />}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/service' element={<Services/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path= '/api' element={<Api/>}/>
        <Route path='/form' element={<Forms/>}/>
      </Routes>
    </div>
  )
}

export default App