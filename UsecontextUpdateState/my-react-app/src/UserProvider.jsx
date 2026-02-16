import { createContext, useState } from "react"


export const UserContext = createContext(null)

const UserProvider = ({children}) => {

    const [user, setUser] = useState({name: "Aishu"})

    const userUpdate =  (newName) => {
        setUser ({name: newName})
    }

    return(<>

    <UserContext.Provider value= {{user, userUpdate}}>
        {children}
    </UserContext.Provider>
    
    </>)
}

export default UserProvider