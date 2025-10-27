import { useState } from 'react';
import { add } from './stringCalculator';

const App = () => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<number | null>(null);
  const [error, setError] = useState<string>('');

  const handleCalculate = () => {
    try {
      setError('');
      const sum = add(input);
      setResult(sum);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setResult(null);
    }
  };

  return (
    <main style={{ padding: '20px', backgroundColor: '#fff', color: '#333' }}>
      <img
        src='https://images.unsplash.com/photo-1594352161389-11756265d1b5?q=80&w=2574&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        alt='An image of a string to depict the concept of a string calculator'
        width={600}
        height={400}
      />

      <h1>String Calculator</h1>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleCalculate();
        }}>
        <label
          htmlFor='numbers-input'
          style={{
            fontSize: '1.2rem',
            fontWeight: 'bold',
            display: 'block',
            marginBottom: '8px',
          }}>
          Enter numbers
        </label>

        <textarea
          id='numbers-input'
          style={{ margin: '10px 0', color: '#333', width: '100%', minHeight: '80px' }}
          placeholder='Enter numbers for calculation(comma separated)...'
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button
          type='submit'
          style={{
            padding: '10px 20px',
            backgroundColor: '#008cba',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '1rem',
          }}>
          Calculate
        </button>
      </form>

      {/* Result display with ARIA live region for dynamic announcements */}
      <div role='status' aria-live='polite' aria-atomic='true'>
        {result !== null && !error && (
          <p style={{ color: 'green', fontWeight: 'bold', marginTop: '15px' }}>
            Result: {result}
          </p>
        )}
        {error && (
          <p style={{ color: 'red', fontWeight: 'bold', marginTop: '15px' }} role='alert'>
            Error: {error}
          </p>
        )}
      </div>

      <p style={{ fontSize: '0.9rem', color: '#666', marginTop: '10px' }}>
        Make sure you enter numbers correctly!
      </p>
    </main>
  );
};

export default App;
