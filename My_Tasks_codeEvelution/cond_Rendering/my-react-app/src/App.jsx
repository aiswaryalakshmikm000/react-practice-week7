
import Usergreeting from "./Usergreeting.jsx"

function App() {

  return(

    <>
    <Usergreeting isloggedIn= {true} userName= "Aishu"/> <br />
    <Usergreeting isloggedIn= {true} /> <br />
    <Usergreeting isloggedIn= {true} userName= ""/> <br />    {/* "" dont takes the default fallback, this case || in the welcome side */}
    </>
    
  )

}

export default App
