//import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from './assets/vite.svg'
//import heroImg from './assets/hero.png'

import { BrowserRouter } from "react-router-dom"
import MainNavBar from "./exam/MainNavBar"

//import './App.css'
function App() {

  return (
    <div>
      <BrowserRouter>
      <MainNavBar/>
      </BrowserRouter>
    </div>
  )
}

export default App
