import React from 'react'
import { useState } from 'react'

const Child = ({onSubmit}) => {

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        onSubmit({name, email})
        setName('')
        setEmail('')
    }

  return (
    <div>
        <form onSubmit={handleSubmit}>
        <label> Name: </label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} required/>
        <label> Email: </label>
        <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} required/>

        <button type='submit'> Submit </button>
        </form>
      
    </div>
  )
}

export default Child
