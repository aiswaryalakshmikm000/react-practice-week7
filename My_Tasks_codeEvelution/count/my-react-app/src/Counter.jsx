import { useState } from "react"

function Counter() {

    const [count, setCount] = useState(0)

    const handleAdd= () => {
        setCount(c => c +1)
    }
    const handleSubtract= () => {
        setCount(c => (c <= 0 ? 0 : c - 1))
    }
    const handleReset= () => {
        setCount(0)
    }

    return(<>

    <h2>{count}</h2>

    <button onClick={handleAdd}> Add </button>
    <button onClick={handleSubtract}> Subtract </button>
    <button onClick={handleReset}> Reset </button>
    
    </>)

}

export default Counter