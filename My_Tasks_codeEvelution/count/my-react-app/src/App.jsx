
import Counter from "./Counter.jsx"
import Useref from "./Useref.jsx"
import SearchCountries from "./SearchCountries.jsx"
import Usenavigate from "./Usenavigate.jsx"
import ShowSum from "./ShowSum.jsx"
import ShowText from './ShowText.jsx'
import ShowTextButton from './ShowTextButton.jsx'
import UseEffectDocTitle from './UseEffectDocTitle.jsx'
import DidMountWillUnmount from './DidMountWillUnmount.jsx'
import Divcolor from "./DivColor.jsx"
import { useState } from "react"
import Button from "./Button.jsx"

function App({}) {


  const [value, setValue] = useState(0)

  
  const handleClick = () => {
    setValue(value+1)
  }

  return(<>

  <Button value= {value} handleClick={handleClick}/>



  

  <Counter/>
  <br /><br /><br />
  <Useref/>
  <br /><br /><br />
  {/* <Usenavigate/> */}
  <br /><br /><br />
  <SearchCountries/>
  <br /><br /><br />
  <ShowSum/>
  <br /><br /><br />
  <ShowText/>
  <br /><br /><br />
  <ShowTextButton/>
  <br /><br /><br />
  <UseEffectDocTitle/>
  <br /><br /><br />
  <DidMountWillUnmount/>
  <br /><br /><br />
  <Divcolor/>
  </>)
}

export default App
