import { useContext } from "react"
import {ButtonContext} from "./ButtonProvider"

const ButtonConsumer = () => {

    const {handleClick, value} = useContext(ButtonContext)

    return(<>
    
        <button onClick={handleClick}>Increment</button>
        <p>{value}</p>

    </>)

}

export default ButtonConsumer