import { useState } from "react";
import "./App.css";
import CounterCard from "./components/CounterCard";

function App() {
  const [counter, setCounter] = useState([0, 0, 0]);

  function resetAll() {
    setCounter((prev) => prev.map(() => 0));
  }

  function handleIncreament(index) {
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

      {counter.map((value, index) => (
        <CounterCard
          key={index}
          value={value}
          onIncrement={() => handleIncreament(index)}
          onDecrement={() => handleDecrement(index)}
          onReset={() => resetAll()}
        />
      ))}
    </div>
  );
}

export default App;
