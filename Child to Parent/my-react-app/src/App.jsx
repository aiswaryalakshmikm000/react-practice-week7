import React, { useState } from "react";
import Button from "./Button.jsx";

function App() {
  const [parentValue, setParentValue] = useState(0);

  // Function to receive updated value from the child
  const handleClick = (newValue) => {
    setParentValue(newValue);
  };

  return (
    <>
      <Button handleClick={handleClick} />
      <p>Parent Value: {parentValue}</p>
    </>
  );
}

export default App;



//updating hte parent value with the child newvalue.  whe ntthe child call the handle click