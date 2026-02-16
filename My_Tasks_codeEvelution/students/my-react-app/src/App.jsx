
import Student from './Student.jsx' //student is teh  child

function App() {     {/*app is the parent*/}
  
  return(
    <>
    <Student name= "Spongebob" age={30} isStudent = {true} isPass={false}/>    <br /> <br />
    <Student name= "Patric" age= {42} isStudent= {true} isPass= {true}/>   <br /> <br />
    <Student name="Squidward" age={29} isStudent= {true} isPass= {true}/>   <br /> <br />
    <Student/>    {/*for testing the defaultProps*/}
    </>
  )
}


export default App
