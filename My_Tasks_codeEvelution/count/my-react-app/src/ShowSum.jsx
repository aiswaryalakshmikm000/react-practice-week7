
import { useState } from "react"

function ShowSum () {

    const [num1, setNum1] = useState("")
    const [num2, setNum2] = useState("")
    let [sum, setSum] = useState(0)

    const handleNum1 = (e) => {
        setNum1(Number(e.target.value))
    }

    const handleNum2 = (e) => {
        setNum2(Number(e.target.value))
    }


    const handleAdd = () => { 
        setSum(num1 + num2)
    }

    return (<>

    <input type="number" value={num1} onChange={(e) => handleNum1(e)}/>  {/*onChange={(e) => setSearchTerm(e.target.value)} */}
    <input type="number" value={num2} onChange={(e) => handleNum2(e)}/>
    
    <button onClick={handleAdd}> Add </button>

    <p>Sum is: {sum}</p>
    
    </>)
}

export default ShowSum