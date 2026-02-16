import useCount from "./useCount"

const Counter = () => {

    const {count, incre, decre, reset} = useCount(0)

  return (
    <div>
        <p>{count}</p>
        <button onClick={incre}> + </button>
        <button onClick={decre}> - </button>
        <button onClick={reset}> reset </button>
    </div>
  )
}

export default Counter
