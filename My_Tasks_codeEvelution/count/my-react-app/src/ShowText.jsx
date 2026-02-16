import { useState } from "react"

function ShowText () {

        const [input, setInput] = useState("")

        const handleType= (e) => {
            setInput(e.target.value)
        }
 
    return (<>

    <input type="text" value={input} onChange={(e) => handleType(e)}/>
    <h3>{input}</h3>
    
    </>)
}

export default ShowText