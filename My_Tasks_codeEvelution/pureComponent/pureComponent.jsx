import React, { PureComponent } from 'react';

class MyComponent extends PureComponent {
  render() {
    console.log("Rendering MyComponent");
    return <h1>{this.props.item.name}</h1>;  //This Item will skip re-render if this.props.item and state are shallow-equal to previous values.
  }
}

export default MyComponent

// component check
import { useState, useEffect } from "react";
import MyComponent from "./MyComponent";

function App() {
  const [count, setCount] = useState(0);

  // Parent re-renders every second
  useEffect(() => {
    const id = setInterval(() => {
      setCount(c => c + 1);
    }, 1000);

    return () => clearInterval(id);
  }, []);

  // IMPORTANT: item object never changes
  const item = { name: "Laptop" };

  console.log("Parent Rendering 🔄");

  return (
    <>
      <h1>PureComponent Test</h1>
      <p>Parent renders every second. Count: {count}</p>

      <MyComponent item={item} />
    </>
  );
}

export default App;




//equivalent in the functional component is the React.memo

import React from 'react';

const MyComponent = React.memo(({ name }) => {
  console.log("Rendering MyComponent");
  return <h1>{name}</h1>;
});