import { useState } from 'react'
import './App.css'

function App() {
  const [display, setDisplay] = useState('0')
  const [previousValue, setPreviousValue] = useState(null)
  const [operation, setOperation] = useState(null)
  const [shouldResetDisplay, setShouldResetDisplay] = useState(false)

  const handleNumberClick = (num) => {
    if (shouldResetDisplay) {
      setDisplay(String(num))
      setShouldResetDisplay(false)
    } else {
      setDisplay(display === '0' ? String(num) : display + num)
    }
  }

  const handleDecimal = () => {
    if (shouldResetDisplay) {
      setDisplay('0.')
      setShouldResetDisplay(false)
    } else if (!display.includes('.')) {
      setDisplay(display + '.')
    }
  }

  const handleOperation = (op) => {
    const currentValue = parseFloat(display)

    if (previousValue === null) {
      setPreviousValue(currentValue)
    } else if (operation) {
      const result = performCalculation(previousValue, currentValue, operation)
      setDisplay(String(result))
      setPreviousValue(result)
    }

    setOperation(op)
    setShouldResetDisplay(true)
  }

  const performCalculation = (prev, current, op) => {
    switch (op) {
      case '+':
        return prev + current
      case '-':
        return prev - current
      case '*':
        return prev * current
      case '/':
        return prev / current
      default:
        return current
    }
  }

  const handleEquals = () => {
    if (previousValue !== null && operation) {
      const currentValue = parseFloat(display)
      const result = performCalculation(previousValue, currentValue, operation)
      setDisplay(String(result))
      setPreviousValue(null)
      setOperation(null)
      setShouldResetDisplay(true)
    }
  }

  const handleClear = () => {
    setDisplay('0')
    setPreviousValue(null)
    setOperation(null)
    setShouldResetDisplay(false)
  }

  const handleBackspace = () => {
    if (display.length === 1) {
      setDisplay('0')
    } else {
      setDisplay(display.slice(0, -1))
    }
  }

  const handleToggleSign = () => {
    const value = parseFloat(display)
    setDisplay(String(value * -1))
  }

  const handlePercentage = () => {
    const value = parseFloat(display)
    setDisplay(String(value / 100))
  }

  return (
    <div className="app-container">
      <div className="calculator">
        <div className="calculator-header">
          <h1>Calculator</h1>
        </div>

        <div className="display-section">
          <div className="display">{display}</div>
        </div>

        <div className="buttons-grid">
          {/* Top Row */}
          <button className="btn btn-function" onClick={handleClear}>
            C
          </button>
          <button className="btn btn-function" onClick={handleToggleSign}>
            +/-
          </button>
          <button className="btn btn-function" onClick={handlePercentage}>
            %
          </button>
          <button
            className="btn btn-operator"
            onClick={() => handleOperation('/')}
          >
            ÷
          </button>

          {/* Row 2 */}
          <button className="btn btn-number" onClick={() => handleNumberClick(7)}>
            7
          </button>
          <button className="btn btn-number" onClick={() => handleNumberClick(8)}>
            8
          </button>
          <button className="btn btn-number" onClick={() => handleNumberClick(9)}>
            9
          </button>
          <button
            className="btn btn-operator"
            onClick={() => handleOperation('*')}
          >
            ×
          </button>

          {/* Row 3 */}
          <button className="btn btn-number" onClick={() => handleNumberClick(4)}>
            4
          </button>
          <button className="btn btn-number" onClick={() => handleNumberClick(5)}>
            5
          </button>
          <button className="btn btn-number" onClick={() => handleNumberClick(6)}>
            6
          </button>
          <button
            className="btn btn-operator"
            onClick={() => handleOperation('-')}
          >
            −
          </button>

          {/* Row 4 */}
          <button className="btn btn-number" onClick={() => handleNumberClick(1)}>
            1
          </button>
          <button className="btn btn-number" onClick={() => handleNumberClick(2)}>
            2
          </button>
          <button className="btn btn-number" onClick={() => handleNumberClick(3)}>
            3
          </button>
          <button
            className="btn btn-operator"
            onClick={() => handleOperation('+')}
          >
            +
          </button>

          {/* Row 5 */}
          <button
            className="btn btn-number btn-zero"
            onClick={() => handleNumberClick(0)}
          >
            0
          </button>
          <button className="btn btn-number" onClick={handleDecimal}>
            .
          </button>
          <button
            className="btn btn-operator btn-equals"
            onClick={handleEquals}
          >
            =
          </button>
        </div>

        <div className="extra-buttons">
          <button className="btn-extra" onClick={handleBackspace} title="Backspace">
            ⌫
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
