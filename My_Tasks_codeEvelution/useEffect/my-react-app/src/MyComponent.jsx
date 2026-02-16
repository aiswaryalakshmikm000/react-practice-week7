import {useState, useEffect} from 'react'

function MyComponent () {

    const [count, setCount] = useState(0)
    const [color, setColor] = useState("green")

    const addCount = () => {
        setCount(c => c+1)
    }

    const subtractCount = () => {
        setCount(c => c-1)
    }

    const changeColor = () => {
        setColor(c => c === "green" ? "red" : "green")
    }

// // RUNS AFTER EVERY RE RENDER
    // useEffect(() => {
    //      document.title = `Count: ${count}`
    // })

// //RUNS AFTER EVERY MOUNT
    // useEffect(() => {
    //      document.title = `RUNS ONLY ONE TIME AFTER MOUNT`
    // }, [])

// //RUNS ON MOUNT + WHEN VALUE CHANGES
    useEffect(() => {
            document.title = `Count: ${count} ${color}`

            // return () => {
            //     //clean code whn component unmounts
            // }
            
    },[count, color])  // if color is not in the dependencies then the titile wont change for the color change



    return(<>

    <div>
        <h2 style= {{color: color}}> Count: {count} </h2>
        <button onClick={addCount}> Add </button> 
        <button onClick={subtractCount}> Subtract </button> <br /><br />
        <button onClick={changeColor}> Change Color </button>
    </div>
    
    </>)
}

export default MyComponent