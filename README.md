# Ex04 Simple Calculator - React Project
## Date:02-12-2026
## Name : MUTTHU M
## Reg No : 212225040269

## AIM
To  develop a Simple Calculator using React.js with clean and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM
### STEP 1
Create a React App.

### STEP 2
Open a terminal and run:
  <ul><li>npx create-react-app simple-calculator</li>
  <li>cd simple-calculator</li>
  <li>npm start</li></ul>

### STEP 3
Inside the src/ folder, create a new file Calculator.js and define the basic structure.

### STEP 4
Plan the UI: Display screen, number buttons (0-9), operators (+, -, *, /), clear (C), and equal (=).

### STEP 5
Create a new file Calculator.css in src/ and add the styling.

### STEP 6
Open src/App.js and modify it.

### STEP 7
Start the development server.
  npm start

### STEP 8
Open http://localhost:3000/ in the browser.

### STEP 9
Test the calculator by entering numbers and operations.

### STEP 10
Fix styling issues and refine content placement.

### STEP 11
Deploy the website.

### STEP 12
Upload to GitHub Pages for free hosting.

## PROGRAM
app.jsx
~~~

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

~~~
app.css
~~~

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: #e8eaf6;
}

.calculator-container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}

.calculator {
  width: 340px;
  padding: 25px;
  background: #222831;
  border-radius: 15px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
}

.calculator h1 {
  color: white;
  text-align: center;
  margin-bottom: 20px;
}

.display {
  width: 100%;
  height: 70px;
  background: #eeeeee;
  border-radius: 8px;
  margin-bottom: 20px;
  padding: 15px;
  font-size: 30px;
  text-align: right;
  overflow: hidden;
  color: #222;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.buttons button {
  height: 55px;
  border: none;
  border-radius: 8px;
  font-size: 21px;
  cursor: pointer;
  background: #eeeeee;
  color: #222;
}

.buttons button:hover {
  background: #cccccc;
}

.buttons .operator {
  background: #00adb5;
  color: white;
}

.buttons .special {
  background: #ff5722;
  color: white;
}

.buttons .equal {
  background: #4caf50;
  color: white;
  grid-row: span 2;
  height: auto;
}

.buttons .zero {
  grid-column: span 2;
}

~~~
index.html
~~~

<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>My React Project</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>

~~~
## OUTPUT
![alt text](<Screenshot 2026-12-02 215924.png>)

## RESULT
The program for developing a simple calculator in React.js is executed successfully.