import React, { useState, useCallback } from 'react';

function App() {
  const [count, setCount] = useState(0);

  // Memoized function using useCallback
  // it prevents the creation of a new function every time a component re-renders unless its dependencies change.
  // same function reference is used if the dependencies are not changed

  const increment = useCallback(() => {
     setCount((c) => c + 1);
  }, []); // render once the component mounts then same reference is used for other  rerenders
// [count] will cause the change of reference of the function so that it will create a new function

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={increment}>Increase</button>
    </div>
  );
}

export default App;
