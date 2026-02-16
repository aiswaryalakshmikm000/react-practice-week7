import {createContext, useState} from "react"
 
// Creating a context for theming
export const ThemeContext = createContext()

function ThemeProvider({children}){

    const [theme, setTheme] = useState("light") // State to track theme (light/dark)
    
    const toggleTheme = () => {
        setTheme (t => t === "light" ? "dark" : "light")
    }

    return(<>
        <ThemeContext.Provider value = {{theme, toggleTheme}}>
            {children}  {/* This ensures that any children inside ThemeProvider get access to ThemeContext */}
        </ThemeContext.Provider>
    </>)
}

export default ThemeProvider