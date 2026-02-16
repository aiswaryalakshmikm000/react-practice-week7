// check main provide store

import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, reset } from './redux/counterSlice'
// import { toggleTheme } from './redux/themeSlice'

const Conter = () => {

    const dispatch = useDispatch()
    const count = useSelector((state) => state.counter.count)
    //const mode = useSelector((state) => state.theme.mode);

  return (
    <div>
        <h2>{count}</h2>
        <button onClick= {() => dispatch(increment())}>increment</button> {/* increment() returns this object: { type: "counter/increment" } */}
        <button onClick= {() => dispatch(decrement())}>decrement</button>
        <button onClick= {() => dispatch(reset())}>reset</button>
        {/* <button onClick= {() => dispatch(toggleTheme())}>toggle</button> */}
    </div>
  )
}

export default Conter
