import React from 'react'
import './Timer.css'

const Timer = ({ time }) => {
  return (
    <div className='timer'>
      <h2>Hora actual:</h2>
      <p>{time.toLocaleTimeString()}</p>
    </div>
  )
}

export default Timer
