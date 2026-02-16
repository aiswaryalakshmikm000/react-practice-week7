import {useState} from 'react'

function MyComponent () {

    const [foods, setFoods] = useState(["apple", "Orange", "Banana"])

    const handleAddFood = () => {
        const newFood = document.getElementById("foodInput").value

        if(newFood){
            document.getElementById("foodInput").value = ""
            setFoods(f => [...f, newFood])
        } 
    }

    const handleRemoveFood = (index) => {
        setFoods(f => f.filter((_,i) => i !== index))
    }

    return(<>

    <div>

        <h2>List of Foods </h2>

        <ul>
            {foods.map((food, index) => {
                return (<li key={index} onClick={() => handleRemoveFood(index)}> {food} </li>)
            })}
        </ul>

        <input type="text" placeholder='Type the food' id='foodInput'/> 
        <button onClick= {handleAddFood}> Add Food </button>


    </div>
    
    
    </>)
}

export default MyComponent