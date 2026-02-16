import {useState} from 'react'

function App() {

  const [car, setCar] = useState({year: 2024,
                                  make: "Ford",
                                  model: "Mustang"
                                })

  const handleYearChange = (e) => {
    setCar((c) => ({...c, year: e.target.value}))
  }

  const handleMakeChange = (e) => {
    setCar((c) => ({...c, make: e.target.value}))
  }

  const handleModelChange = (e) => {
    setCar((c) => ({...c, model: e.target.value}))
  }
  
  return (<>
            <div>
            
            <p> Your car is:  {car.year} {car.make} {car.model} </p>

            <input type="number" value= {car.year} onChange= {handleYearChange} /> <br /><br />
            <input type="text" value={car.make} onChange={handleMakeChange}/> <br /><br />
            <input type="text" value={car.model} onChange={handleModelChange}/> <br /><br />

            </div>

  </>)

}

export default App
