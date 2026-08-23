import { Link, Route, Routes } from 'react-router-dom';
import { useState } from 'react';

function HomePage() {
  return (
    <div className="page">
      <h1>Hello Page</h1>
      <p>Welcome to the sample React site.</p>
      <Link to="/form">Go to form page</Link>
    </div>
  );
}

function FormPage() {
  const [value, setValue] = useState('');
  const [error, setError] = useState('');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = event.target.value;
    setValue(inputValue);

    if (inputValue.trim() === '') {
      setError('Please enter a value.');
      return;
    }

    const isNumber = /^-?\d+(\.\d+)?$/.test(inputValue.trim());
    setError(isNumber ? 'Valid number.' : 'Invalid. Please enter a number.');
  };

  return (
    <div className="page">
      <h1>Form Page</h1>
      <Link to="/">Back to hello page</Link>

      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label htmlFor="number-input">Enter a number</label>
        <input
          id="number-input"
          type="text"
          value={value}
          onChange={handleChange}
          placeholder="Type a number"
        />
        <p className={error === 'Valid number.' ? 'success' : 'error'}>{error || ' '}</p>
      </form>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/form" element={<FormPage />} />
    </Routes>
  );
}
