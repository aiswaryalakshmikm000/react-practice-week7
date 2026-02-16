import { useState } from "react"

function ShowTextButton () {

        const [input, setInput] = useState("")
        const [value, setValue] = useState("")

        const handleType= (e) => {
           setInput(e.target.value)
        }

        const addClick = () => {
            setValue(input)
        }
 
    return (<>

    <input type="text" value={input} onChange={(e) => handleType(e)}/>
    <button onClick={addClick}>Add text</button>
    <h3>Text is: {value}</h3>
    
    </>)
}

export default ShowTextButton