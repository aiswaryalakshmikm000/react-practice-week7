// Child.js
import React from "react";

const Child = ({ count, onIncrement, onDecrement }) => {
  return (
    <div>
      <h2>Child Component</h2>
      <h3>Count: {count}</h3>
      <button onClick={onIncrement}>Increment</button>
      <button onClick={onDecrement}>Decrement</button>
    </div>
  );
};

export default Child;
