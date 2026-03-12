import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  const handleAdd = () => {
    setCount((currentCount) => currentCount + 1);
  };

  const handleDecrease = () => {
    setCount((currentCount) => currentCount - 1);
  };

  const handleReset = () => {
    setCount(0);
  };

  const counterSytle = {
    border: "2px solid yellow",
    padding: "1rem",
    borderRadius: "10px",
  };
  return (
    <div style={counterSytle}>
      <h3>Count: {count}</h3>
      <div style={{ display: "flex", gap: "0.5rem", justifyContent: "center" }}>
        <button onClick={handleAdd}>Increase</button>
        <button onClick={handleDecrease}>Decrease</button>
        <button onClick={handleReset}>Reset</button>
      </div>
    </div>
  );
}
