
// By default, refs don’t pass through components.
// If a parent passes a ref to a child component, it normally points to the child component itself, not to an element inside it.

// To allow the parent to directly access internal elements or methods inside the child, we use forwardRef.
// Normally, refs only expose a single thing — usually a DOM node.
// But if you want to expose specific methods or actions to the parent (not the full DOM), use useImperativeHandle.


import { useRef } from "react"
import Child from "./Child"

const Parent = () => {
    const customRef = useRef()

    return ( 
        <>
        <Child ref= {customRef} /> 
        <button onClick ={() => customRef.current.focus()}> Focus </button> {/*Now customRef.current refers to the object returned by useImperativeHandle, */}
        <button onClick ={() => customRef.current.clear()}> Clear </button>
        </>
    )

}

export default Parent