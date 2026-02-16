
import useToggle from "./useTogle"

const Toggle = () => {
        
  const [isOpen, toggleOpen] = useToggle(false)

  return (
    <>
      <button onClick={toggleOpen}>{isOpen ? "hide message" : "show message"}</button>

      {isOpen && <p>message is visible</p>}
    </>
  )
}

export default Toggle
