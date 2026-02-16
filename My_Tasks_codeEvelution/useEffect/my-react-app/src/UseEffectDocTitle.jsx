
import {useEffect, useState} from 'react'

function UseEffectDocTitle(){
    
    const [count, setCount] = useState(0);
    const [color, setColor] = useState("Green")

    useEffect(() => {
        setColor(c=> c === 'Green' ? 'Red' : 'Green' )
        document.title = `${color} ${count}`
    }, [count])

    const addHandler = () => {
        setCount(c => c+1)
        // setColor(c => c === "green" ? "red" : "green")
    }

    return(<>
    <button onClick={addHandler}>ADD</button>
    <h1 style={{color: color}}> Color </h1>
    <h1>{count}</h1>
    </>)
}

export default UseEffectDocTitle