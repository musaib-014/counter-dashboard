import { useState } from "react";
import "./App.css";
import CounterCard from "./components/CounterCard";

function App() {
  const [counter, setCounter] = useState([0, 0, 0]);

  function resetAll() {
    setCounter((prev) => prev.map(() => 0));
  }
  function addCounter() {
    setCounter((prev) => [...prev, 0]);
  }

  function handleIncrement(index) {
    setCounter((prev) => prev.map((val, i) => (i === index ? val + 1 : val)));
  }
  function handleDecrement(index) {
    setCounter((prev) => prev.map((val, i) => (i === index ? val - 1 : val)));
  }

  const total = counter.reduce((sum, val) => sum + val, 0);
  return (
    <div className="content">
      <h1>Counter Dashboard</h1>
      <h1>Total: {total}</h1>

      <button onClick={resetAll}>Reset All</button>
      <button onClick={addCounter}>Add Counter</button>

      {counter.map((value, index) => (
        <CounterCard
          key={index}
          value={value}
          onIncrement={() => handleIncrement(index)}
          onDecrement={() => handleDecrement(index)}
        />
      ))}
    </div>
  );
}

export default App;
