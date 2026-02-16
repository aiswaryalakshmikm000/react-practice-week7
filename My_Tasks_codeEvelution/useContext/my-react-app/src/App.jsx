import ButtonConsumer from "./ButtonConsumer"
import ButtonProvider from "./ButtonProvider"
import ComponentA from "./ComponentA"
import DataConsumer from "./DataConsumer"
import DataProvider from "./DataProvider"
import ThemeProvider from "./ThemeProvider"  //import parent
import ThemedComponent from "./ThemedComponent"  //import child

function App() {

  return (<>
  <ComponentA/>  {/* This remains unaffected by the theme */}

    <br />
    <br />

  <ThemeProvider>   {/* Only ThemedComponent gets access to ThemeContext values tehme and toggleTheme */}
    <ThemedComponent/> {/*ThemedComponent reads the theme from ThemeContext and sets the background accordingly.*/}
  </ThemeProvider>

<br />
<br />

  <DataProvider>
    <DataConsumer/>
  </DataProvider>


  <ButtonProvider>
    <ButtonConsumer/>
  </ButtonProvider>

  </>)

}



export default App
