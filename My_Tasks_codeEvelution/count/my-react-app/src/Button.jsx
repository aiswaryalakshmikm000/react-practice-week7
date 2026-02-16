
import React from 'react'

const Button = ({ value, handleClick}) => {
  return (
    <div>

    <button onClick={handleClick}>{value}</button>
      
    </div>
  )
}

export default Button
