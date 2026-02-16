import React, { useState } from "react";

function ControlledClickInput() {
  const [value, setValue] = useState(""); // Controlled value
  // const [bgColor, setBgColor] = useState("white"); // Background color

  const handleClick = () => {
    // Set value and background color on button click
    setValue("Hello World");
    // setBgColor("lightgreen");
  };

  return (
    <div>
      <input
        type="text"
        value={value} // Controlled value
        // style={{ backgroundColor: bgColor }}
        placeholder="Click the button"
      />
      <button onClick={handleClick}>Set Value & Change Color</button>
    </div>
  );
}

export default ControlledClickInput;
