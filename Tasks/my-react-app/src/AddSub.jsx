import React, { useState, useEffect } from 'react';

export default function AddSub() {
    const [count, setCount] = useState(0);
    useEffect(() => {
      document.title = `${count}`;
    }, [count]); 
  
    function incrementCount() {
      setCount(c => c + 1);
    }
    function decrementCount() {
      setCount(c => c - 1);
    }
  
    return (
        <div>
          <h1>Count: {count}</h1>
          <button onClick={incrementCount}>Increment</button>
          <button onClick={decrementCount}>Decrement</button>
        </div>
      );
    }
    
    