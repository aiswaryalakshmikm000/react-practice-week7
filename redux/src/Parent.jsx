// Parent.js
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement } from "./store/counterSlice";
import Child from "./Child";

const Parent = () => {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Count: {count}</h2>
      <Child count={count} onIncrement={() => dispatch(increment())} onDecrement={() => dispatch(decrement())} />
    </div>
  );
};

export default Parent;
