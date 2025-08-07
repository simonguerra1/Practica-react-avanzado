import React, { useRef } from 'react'
import './Calculadora.css'

function Calculadora() {
  const input = useRef()
  const numero1 = useRef(null)
  const operacion = useRef(null)
  const historial = useRef([])
  const resultado = useRef(null)
  const mostrarResultado = useRef()
  const mostrarHistorial = useRef()

  function guardarOperacion(simbolo) {
    const valor = parseFloat(input.current.value)

    if (!isNaN(valor)) {
      numero1.current = valor
      operacion.current = simbolo
      input.current.value = ''
    }
  }

  function calcular() {
    const numero2 = parseFloat(input.current.value)
    const simbolo = operacion.current
    const a = numero1.current
    const b = numero2

    if (isNaN(a) || isNaN(b)) return

    let resultadoFinal

    if (simbolo === '+') {
      resultadoFinal = a + b
    } else if (simbolo === '-') {
      resultadoFinal = a - b
    } else if (simbolo === '*') {
      resultadoFinal = a * b
    } else if (simbolo === '/') {
      resultadoFinal = b !== 0 ? a / b : 'Error'
    } else {
      resultadoFinal = 'Error'
    }

    input.current.value = ''
    resultado.current = resultadoFinal
    historial.current.push(resultadoFinal)

    mostrarResultado.current.innerText = `Último resultado: ${resultadoFinal}`

    const ordenado = [...historial.current].sort((x, y) => x - y)
    mostrarHistorial.current.innerText = `Historial (ordenado): ${ordenado.join(
      ', '
    )}`

    numero1.current = null
    operacion.current = null
  }

  return (
    <div className='calculadora'>
      <h2>Calculadora</h2>
      <input type='number' ref={input} placeholder='Escribe un número' />
      <div>
        <button onClick={() => guardarOperacion('+')}>+</button>
        <button onClick={() => guardarOperacion('-')}>-</button>
        <button onClick={() => guardarOperacion('*')}>*</button>
        <button onClick={() => guardarOperacion('/')}>/</button>
        <button onClick={calcular}>=</button>
      </div>
      <p ref={mostrarResultado}></p>
      <p ref={mostrarHistorial}></p>
    </div>
  )
}

export default Calculadora
