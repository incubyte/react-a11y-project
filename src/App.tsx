import { useState, type DOMAttributes } from 'react';
import getSum, { defaultSeprator } from "./stringCalculator"

const App = () => {
  const [input, setInput] = useState<string>('');
  const [limiter, setLimiter] = useState<string>(defaultSeprator);
  const [result, setResult] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const handleCalculate = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);
    if (!input) {
      setErrorMessage("Please enter a non empty input")
      return;
    }

    try {
      const sum = getSum(input, limiter)
      setResult(sum)

    } catch (error) {
      setErrorMessage((error as Error).message)
    }
  };

  return (
    <div style={{ padding: '20px', backgroundColor: '#fff', color: '#55504bff' }}>
      <img
        alt="Calculator application banner showing mathematical symbols and numbers"
        src='https://images.unsplash.com/photo-1594352161389-11756265d1b5?q=80&w=2574&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        width={600}
        height={400}
      />

      <h1>String Calculator</h1>

      <form onSubmit={handleCalculate}>


        <label
          htmlFor="numbers-input"
          style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#black' }}
        >
          Enter numbers <span aria-label="required">*</span>
        </label>
        <input
          id="numbers-input"
          type="text"
          style={{ margin: '10px 0', color: '#black' }}
          placeholder='Enter numbers'
          value={input}
          onChange={(e) => setInput(e.target.value)}
          required
          aria-required="true"
          aria-invalid={errorMessage ? "true" : "false"}
          aria-describedby={errorMessage ? "error-message" : undefined}
        />

        <label
          htmlFor="limiter-input"
          style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: 'black' }}
        >
          Enter Custom Limiter (Optional)
        </label>
        <input
          id="limiter-input"
          type="text"
          style={{ margin: '10px 0', color: 'black' }}
          placeholder='Enter Limiter to split by (Optional)'
          value={limiter}
          onChange={(e) => setLimiter(e.target.value)}
        />
        <br />
        <button
          type="submit"
          style={{
            padding: '10px',
            backgroundColor: '#008cba',
            color: '#fff',
            border: 'none',
          }}>
          Calculate
        </button>
      </form>

      {result !== null &&
        <strong
          id="result"
          style={{ color: 'green' }}>Result: {result}</strong>
      }
      <p id="numbers-help">Make sure you enter numbers correctly!</p>
      {
        errorMessage &&
        <strong id="error-message"
          style={{ color: 'red' }}>{errorMessage}</strong>
      }

    </div>
  );
};

export default App;
