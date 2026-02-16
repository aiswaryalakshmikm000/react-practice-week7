import React from 'react'
import { useContext } from 'react'
import { dataContext } from './DataProvider'

const DataConsumer = () => {

    const {data, updateData} = useContext(dataContext)

  return (
    <div>
        <p>Current Data : {data.length > 0 ? data[0] : "No more data"} </p>
        <button onClick={() => {updateData()}}>Update Data</button>
    </div>
  )
}

export default DataConsumer

