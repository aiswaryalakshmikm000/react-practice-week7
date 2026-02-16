import React, { useState } from "react";

const Button = ({ handleClick }) => {
  const [value, setValue] = useState(0);

  // When the button is clicked, update the value in the button and notify the parent
  const onButtonClick = () => {
    const newValue = 1;
    setValue(newValue) //update child's local state
    handleClick(newValue);  // Notify the parent about the updated value send new value to parent
  };

  return (
    <button onClick={onButtonClick}>{value}</button>
  );
};

export default Button;
