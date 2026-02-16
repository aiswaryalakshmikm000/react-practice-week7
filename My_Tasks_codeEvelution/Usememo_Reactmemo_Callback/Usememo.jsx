// to prevent re-running a costly function when it’s not needed.
// memoizes (remembers) a computed value so React doesn’t recalculate it unless its dependencies change

import { useMemo, useState } from 'react'

const UsememoExample = () => {
  const [count, setCount] = useState(0)
  const [text, setText] = useState('')

  const expensiveFunction = (number) => {
    console.log('expensiveFunction calculates as the count changed')
    let res = 0
    for(let i=0; i< 1000000; i++){
      res+= number
    }
    return res
  }

  // runs expensiveFunction(count) only when count changes.
  const memoizedExpFunction = useMemo(() => expensiveFunction(count), [count])
  
  return (
    <>
    <h1>Value: {memoizedExpFunction} </h1>

    {/* Increment button increases count by 1 (triggers recomputation). */}
    <button onClick= {() => setCount (count+1)}>Increment</button>

    {/* When text changes, React re-renders the component, but doesn’t re-run the expensive calculation */}
    <input onChange={(e) => setText(e.target.value)} value={text}/>
    </>
  )
}

export default UsememoExample