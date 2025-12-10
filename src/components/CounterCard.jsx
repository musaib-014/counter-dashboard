import "./CounterCard.css";

function CounterCard({ value, onIncrement, onDecrement }) {
  return (
    <div className="counter-card">
      <h1>{value}</h1>
      <button onClick={onIncrement}>+</button>
      <button onClick={onDecrement}>-</button>
    </div>
  );
}

export default CounterCard;
