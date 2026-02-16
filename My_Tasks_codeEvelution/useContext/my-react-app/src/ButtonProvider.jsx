
import { useState, createContext } from "react"

export const ButtonContext = createContext(null)

const ButtonProvide = ({children}) => {

    const [value, setValue] = useState(0)
    
    const handleClick = () => {
        setValue(v => v+1)
    }

    return(<>

    <ButtonContext.Provider value={{handleClick, value}}>
        {children}
    </ButtonContext.Provider>
    
    </>)
}

export default ButtonProvide