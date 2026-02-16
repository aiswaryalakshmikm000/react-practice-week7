import WithLogger from "./WithLogger"
import Message from "./Message"

function App() {
  const LoggerMessage = WithLogger(Message)
  return (
    <>
    <LoggerMessage name = {'aishu'}/>
    </>
  )
}

export default App
