function CounterCard({ value, onIncrement, onDecrement, onReset }) {
  return (
    <>
      <h1>{value}</h1>
      <button onClick={onIncrement}>+</button>
      <button onClick={onDecrement}>-</button>
      <button onClick={onReset}>Reset</button>
    </>
  );
}

export default CounterCard;
