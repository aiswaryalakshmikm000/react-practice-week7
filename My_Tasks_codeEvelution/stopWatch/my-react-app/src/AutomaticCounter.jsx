import {useEffect, useState} from 'react'

export default function App() {
    const [count, setCount] = useState(0)

    useEffect(() => {
        let timer = setInterval(() => {
            setCount(p=> p+1)
        },1000)
        return (() => clearInterval(timer))
    },[])
  return <>
  <p>{count}</p>
  </>
}

///================pause and resume


import React, { useEffect, useState } from "react";

const AutomaticCounter = () => {
  const [count, setCount] = useState(0);
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    let timer;
    if (isRunning) {
      timer = setInterval(() => {
        setCount((p) => p + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isRunning]);

  return (
    <div>
      <p>{count}s</p>
      <button onClick={() => setCount((p) => p + 1)}> ADD </button>
      <button onClick={() => setCount((p) => p - 1)}> SUB </button>
      <button onClick={() => setIsRunning(!isRunning)}>
        {isRunning ? "pause" : "resume"}
      </button>
      <button onClick={() => setCount((p) => 0)}> RESET </button>
    </div>
  );
};

export default AutomaticCounter;
