
import { useReducer } from "react";

function countReducer(state, action) {
  switch (action.type) {
    case "add":
      return state + 1; //{ count: state.count + 1 };
    case "sub":
      return state <= 0 ? 0 : state-1  // { count: state.count <= 0 ? 0 : state.count - 1 }
    case "reset": 
      return 0; //{ count: 0 };
    default: 
      return state;
  }
}

const RedCounters = () => {
  const [state, dispatch] = useReducer(countReducer, 0);// {count : 0}

  return (
    
    <>
      <h2>{state}</h2>
      <button onClick={() => dispatch({ type: "add" })}>ADD</button>
      <button onClick={() => dispatch({ type: "sub" })}>SUB</button>
      <button onClick={() => dispatch({ type: "reset" })}>RESET</button>
    </>

  );
};

export default RedCounters;
