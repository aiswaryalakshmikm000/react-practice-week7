import { useRef, useImperativeHandle, forwardRef } from "react";

const Child = forwardRef((_, ref) => {

  const inputRef = useRef()
  
  useImperativeHandle(ref, () => ({
    focus: () => {
      inputRef.current.focus()
    },
    clear: () => {
      inputRef.current.value = ''    //inputRef.current.style.color || backgroundColor
    }
  }))

  return (
    <>
    <input type="text" ref={inputRef}/>
    </>
  )

})

export default Child