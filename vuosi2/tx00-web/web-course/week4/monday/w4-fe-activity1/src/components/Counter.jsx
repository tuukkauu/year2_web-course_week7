import { useState } from 'react';
import './Counter.css';

const Counter = () => {
  const [theme, setTheme] = useState('light');
  const [count, setCount] = useState(0);

  function Increment() {
    setCount(count + 1);
  }
  function Decrement() {
    setCount(count - 1);
  }

  function toggleTheme() {
    setTheme(theme === 'light' ? 'dark' : 'light');
  }


  return (
    <div className={`state ${theme}`}>
      <h1>UseState Component</h1>
      <button onClick={() => setTheme('dark')}>Dark</button>
      <button onClick={() => setTheme('light')}>Light</button>
      <button onClick={toggleTheme}>Toggle Theme</button>
      <h2>DISPLAYING COUNT: {count}</h2>
      <button onClick={() => {{Increment();}}}>
        Increment
      </button>
      <button onClick={() => {{Decrement();}}}>
        Decrement
      </button>
    </div>
    );
  };


export default Counter;
