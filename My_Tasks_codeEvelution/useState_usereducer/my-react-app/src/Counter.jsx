
import {useState} from 'react'

function Counter () {


    const [count, setCount] = useState(0)
    
    const incrementCounter = () => {
        setCount(count+1) //normal case
        // setCount((count) => count+1)  //can be given as a updater function
        // setCount((count) => count+1)  //VALUE  3 TIMES INCREASES
    }

    const decrementCounter = () => {
        setCount((count) => (count <= 0 ? 0 : count-1))
        // setCount((count) => (count>0 ? count-1 : 0))
        // setCount((count) => (count>0 ? count-1 : 0))
    }

    const resetCounter = () => {
        setCount(0)
    }

    return (<>

            <div className='counter-container'>

            <p className='counter-display'> {count} </p>

            <div className='inner-container'>
                <button className='button' onClick={incrementCounter}> Increment count </button>
                <button className='button' onClick={decrementCounter}> Decrement count</button>
                <button className='button' onClick={resetCounter}> Reset count </button>
            </div>

            

            </div>
    
    </>)

}

export default Counter