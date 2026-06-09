import { useState } from 'react';
import './App.css';

function App() {
  const [balance, setBalance] = useState('');
  const [rate, setRate] = useState('');
  const [term, setTerm] = useState('15');
  const [output, setOutput] = useState('');

  const calculatePayment = (loanBalance, interestRate, loanTerm) => {
    const P = parseFloat(loanBalance);
    const annualRate = parseFloat(interestRate);
    const years = parseInt(loanTerm);

    if (isNaN(P) || isNaN(annualRate) || isNaN(years)) {
      setOutput('Please enter valid numbers');
      return;
    }

    const r = annualRate / 12 / 100;
    
    const n = years * 12;

    const monthlyPayment = (P * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1);

    setOutput(`$${monthlyPayment.toFixed(2)} is your payment`);
  };

  return (
    <>
      <h1>Mortgage Calculator</h1>

      {}
      <div>
        <label>Loan Balance</label>
        <input 
          type="number" 
          data-testid="balance" 
          value={balance}
          onChange={(e) => setBalance(e.target.value)}
        />
      </div>

      {}
      <div>
        <label>Interest Rate (%)</label>
        <input 
          type="number" 
          step="0.01" 
          data-testid="rate" 
          value={rate}
          onChange={(e) => setRate(e.target.value)}
        />
      </div>

      {}
      <div>
        <label>Loan Term (years)</label>
        <select 
          data-testid="term" 
          value={term}
          onChange={(e) => setTerm(e.target.value)}
        >
          <option value="15">15</option>
          <option value="30">30</option>
        </select>
      </div>

      {}
      <button 
        data-testid="submit"
        onClick={() => calculatePayment(balance, rate, term)}
      >
        Calculate
      </button>

      {}
      <div id="output" data-testid="output">
        {output}
      </div>
    </>
  );
}

export default App;