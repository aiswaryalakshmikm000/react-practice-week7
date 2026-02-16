import {useNavigate} from 'react-router-dom'

function Usenavigate(){

    const navigate = useNavigate()

    const navigaePage= () => {
        navigate("/new page")
    }

    const goBack= () => {
        navigate(-1)
    }

    return (
        <div>
            
        <h1> HOME PAGE </h1>
        <button onClick={navigaePage}>Go to new page </button>
        <button onClick={goBack}> Go Back </button>

        </div>
    )
}


export default Usenavigate