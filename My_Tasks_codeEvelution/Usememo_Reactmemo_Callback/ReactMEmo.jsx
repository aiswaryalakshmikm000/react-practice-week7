

//======================================================react memo==============================================

import React, { useState } from "react";

const Child1 = React.memo(({ name }) => {
  console.log("Child1 rendered");
  return <div>{name}</div>;
});

function Parent() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <Child1 name="Aishu" />
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}


//react memo dont memoize if the props passed are object an array, in that case 
//memoize the obj or the array and then pass


const Child = React.memo(({ data }) => {
  console.log("Child rendered");
  return <div>{data.name}</div>;
});

function Parent() {
  const [count, setCount] = useState(0);

  // const obj = { name: "Aiswarya" }; // new object each render -> Child re-rendersnder

  // With useMemo -> stable reference across renders -> Child won't re-render
  const obj = useMemo(() => ({ name: 'Aishu' }), []) //usememo or otherwise custom compare for the prevProp and newProp change. this usememo give the same object refrence so prev === new is true so child not rerender 
  // For objects/arrays/functions it checks the reference (prevProp === nextProp). every rerender creates a new object or array 
  
  return (
    <div>
      <Child data={obj} />
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}
