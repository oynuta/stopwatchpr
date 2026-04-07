// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
import './App.css'
import { Routes, Route ,Link } from 'react-router'
import './components/Header'
import Header from './components/Header'

function App() {

  return (
   <>

    <Header/>

   <Routes>
    <Route path='/' element={<h1>Home</h1>}></Route>
    <Route path='/about' element={<h1>About</h1>}></Route>
    <Route path='/projects' element={<h1>Projects</h1>}></Route>
   </Routes>
   </>
  )
}

export default App
