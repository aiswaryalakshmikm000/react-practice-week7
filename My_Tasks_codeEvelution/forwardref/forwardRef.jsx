import { useRef } from "react";
import Child from './Child'

const Parent = () => {
    const inputRef = useRef()

    const handleClick = () => {
        inputRef.current.focus()
    }

    return (
        <>
        <Child ref= {inputRef}/>
        <button onClick= {handleClick}> Focus </button>
        </>
    )
} 

export default Parent