import { useState } from "react"


function MyComponent(){


    const [name, setName] = useState("Guest")
    const updateName = () => {
        setName("Aishwarya Lakshmi KM")
    }

//==========================================================

    const [age, setAge] = useState(0)
    const updateAge = () => {
        setAge(age+1)
    }

//==========================================================

    const [isEmployed, setIsEmployed] = useState(false)
    const toggleEmpoyedStatus = () => {
        setIsEmployed(!isEmployed)
    }


    return (<>

            <div className= "profile-container">

                <p className="display"> Name: {name}</p>
                <button className='button' onClick= {updateName}> Set Name </button> <br /><br /><br />

                <p className="display">Age: {age}</p>
                <button className='button' onClick= {updateAge} > Increment Age </button><br /> <br /><br />

                <p className="display">Is employed: {isEmployed ? "Yes" : "No"}</p>
                <button className='button' onClick= {toggleEmpoyedStatus} > Toggle Status </button> <br /><br /><br />

            </div>
    
    </>)
}


export default MyComponent