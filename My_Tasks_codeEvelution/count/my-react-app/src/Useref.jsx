
// import {useRef} from 'react'

// function Useref () {

//     const inputRef = useRef(null)

//     const handleFocus = () => {
//         inputRef.current.focus()
//     }


//     return (<div>

//             <input type="text" ref={inputRef} />
//             <button onClick={handleFocus}> Focus input </button>
//     </div>)
// }

// export default Useref


// prev count storing along with the change in the count ========================================

import React, { useState, useEffect, useRef } from 'react';

function PreviousValueExample() {
  const [count, setCount] = useState(0);
  const prevCountRef = useRef();

  useEffect(() => {
    prevCountRef.current = count; // update ref with current count after render // current: The actual value stored inside the ref.
  });

  const prevCount = prevCountRef.current; //Reads the previous render’s count value.

  return (
    <div>
      <h1>Current Count: {count}</h1>
      <h2>Previous Count: {prevCount}</h2>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}

export default PreviousValueExample;