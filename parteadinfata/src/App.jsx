import { useState } from 'react'
import './App.css'
import Header from './headder.jsx'
import MainLogo from './mainlogo.jsx'
import BandaWelcome from './bandawelcome.jsx'
import BandaFooter from './bandafooter.jsx'

function App() {

  function popupSearch(){
    
  }

  function switchTabLogin(){

  }

  function switchTabRegister(){

  }

  return (
   <div className='container'>
    <Header />
    <MainLogo />
    <BandaWelcome />
    <BandaFooter />
   </div> 
  )
}

export default App
