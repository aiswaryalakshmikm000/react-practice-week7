// change background color of an uncontroller component

import React, {useRef} from 'react'

const unControlled = () => {

    const inputRef = useRef()

    const changeColor = () => {   // or inputRef.current.value 
        inputRef.current.style.backgroundColor = inputRef.current.style.backgroundColor === 'blue' ? 'green' : 'blue'
    }

  return (
    <div>
        <input ref = {inputRef} type = 'text'/>
        <button onClick={changeColor}>Change bg color</button>
      
    </div>
  )
}

export default unControlled
