
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import Food from './Food.jsx'
import Parent from './Parent.jsx'




let foods = {
  fruit1: "Orange",
  fruit2: "Banana"
}


function App() {

  return (
    <>
      <Header/>
      <Food myFood={foods} />
      <Parent/>
      <Footer />
    </>
  );



}

export default App
