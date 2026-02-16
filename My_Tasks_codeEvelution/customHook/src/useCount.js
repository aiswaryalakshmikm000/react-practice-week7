import { useState } from "react"

function useCount (initialValue = 0) {
    const [count, setCount] = useState(initialValue)

    const incre = () =>{
        setCount(p => p+1)
    }
    const decre = () =>{
        setCount(p => p <=0 ? 0 : p-1)
    }
    const reset = () =>{
        setCount(p => 0)
    }

    return {count, incre, decre, reset}
}

export default useCount