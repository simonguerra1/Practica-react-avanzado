import React from 'react'
import Timer from './components/Timer/Timer'
import { useClock } from './CustomHooks/useClock'
import './App.css'
import Calculadora from './components/Calculator/Calculadora'

function App() {
  const time = useClock()

  return (
    <div className='App'>
      <h1>Mi práctica de React</h1>
      <Timer time={time} />
      <Calculadora />
    </div>
  )
}

export default App
