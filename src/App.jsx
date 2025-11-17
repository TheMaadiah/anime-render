import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import Anime from './pages/Anime'
import About from './pages/About'
import "./pages/myStyle.css"


function App() {
  
  return (
    <>
    <Navbar />
   <Routes>
      <Route 
      path='/'
      element={<Home />}/>
    <Route 
      path='/Anime'
      element={<Anime />}/>
      <Route 
      path='/About'
      element={<About />}/>
   </Routes>
   </>
  )
}

export default App;