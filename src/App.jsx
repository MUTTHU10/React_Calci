
import { useState } from 'react'
import './App.css'

function App() {
  const [display, setDisplay] = useState('0')
  const [firstValue, setFirstValue] = useState(null)
  const [operator, setOperator] = useState(null)
  const [newNumber, setNewNumber] = useState(false)

  const handleNumber = (number) => {
    if (display === 'Error' || newNumber) {
      setDisplay(number)
      setNewNumber(false)
    } else {
      setDisplay(display === '0' ? number : display + number)
    }
  }

  const handleOperator = (op) => {
    setFirstValue(Number(display))
    setOperator(op)
    setNewNumber(true)
  }

  const calculate = () => {
    if (firstValue === null || operator === null) return

    const secondValue = Number(display)
    let result

    switch (operator) {
      case '+':
        result = firstValue + secondValue
        break
      case '-':
        result = firstValue - secondValue
        break
      case '*':
        result = firstValue * secondValue
        break
      case '/':
        result = secondValue === 0 ? 'Error' : firstValue / secondValue
        break
      default:
        return
    }

    setDisplay(
      result === 'Error'
        ? 'Error'
        : String(Number(result.toFixed(8)))
    )
    setFirstValue(null)
    setOperator(null)
    setNewNumber(true)
  }

  const clear = () => {
    setDisplay('0')
    setFirstValue(null)
    setOperator(null)
    setNewNumber(false)
  }

  const deleteNumber = () => {
    if (display === 'Error' || display.length === 1) {
      setDisplay('0')
    } else {
      setDisplay(display.slice(0, -1))
    }
  }

  const decimal = () => {
    if (display === 'Error' || newNumber) {
      setDisplay('0.')
      setNewNumber(false)
    } else if (!display.includes('.')) {
      setDisplay(display + '.')
    }
  }

  return (
    <div className="calculator-container">
      <div className="calculator">
        <h1>Calculator</h1>

        <div className="display">{display}</div>

        <div className="buttons">
          <button className="special" onClick={clear}>C</button>
          <button className="special" onClick={deleteNumber}>⌫</button>
          <button className="operator" onClick={() => handleOperator('/')}>÷</button>
          <button className="operator" onClick={() => handleOperator('*')}>×</button>

          <button onClick={() => handleNumber('7')}>7</button>
          <button onClick={() => handleNumber('8')}>8</button>
          <button onClick={() => handleNumber('9')}>9</button>
          <button className="operator" onClick={() => handleOperator('-')}>−</button>

          <button onClick={() => handleNumber('4')}>4</button>
          <button onClick={() => handleNumber('5')}>5</button>
          <button onClick={() => handleNumber('6')}>6</button>
          <button className="operator" onClick={() => handleOperator('+')}>+</button>

          <button onClick={() => handleNumber('1')}>1</button>
          <button onClick={() => handleNumber('2')}>2</button>
          <button onClick={() => handleNumber('3')}>3</button>
          <button className="equal" onClick={calculate}>=</button>

          <button className="zero" onClick={() => handleNumber('0')}>0</button>
          <button onClick={decimal}>.</button>
        </div>
      </div>
    </div>
  )
}

export default App
