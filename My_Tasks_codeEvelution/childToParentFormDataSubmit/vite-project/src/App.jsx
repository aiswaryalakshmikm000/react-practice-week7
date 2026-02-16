import { useState } from "react"
import Child from './Child'

function App() {
  const [formData, setFormData] = useState(null)

  const handleFormSubmit = (data) => { //passed data from the child
    setFormData(data)
  }

  return (
    <>
    <Child onSubmit={handleFormSubmit}/>

    {formData && (
      <div>
        <p> {formData.name} </p>
        <p> {formData.email} </p>
      </div>
    )}
    </>
  )
}

export default App
