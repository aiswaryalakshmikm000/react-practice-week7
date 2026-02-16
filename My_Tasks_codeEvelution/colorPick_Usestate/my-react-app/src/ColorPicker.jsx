
import {useState} from 'react'

function ColorPicker() {

    const [color, setColor] = useState("red")
    
    const handleColorChange= (e) => {
        setColor(e.target.value)
    }

    return (<>

            <div className='color-picker-container'>
                <h1>Color Picker</h1>
                <div className='color-display' style={{backgroundColor: color}}>
                    <p>Select color: {color}</p>
                </div>

                <label> Select Color: </label>
                <input type="color" value={color} onChange={(e) => handleColorChange(e)}/>
            </div>

    </>)

}

export default ColorPicker