
import ProfileCard from "./ProfileCard.jsx"
import AddSub from "./AddSub";



function App() {

  const data = [
    { id: 1, name: 'Leanne Graham', email: 'leannegraham@abc.com' },
    { id: 2, name: 'Ervin Howell', email: 'ervinhowell@abc.com' }]
  

  

  return(
    <>
    <ProfileCard props = {data}/>
    <AddSub />
    </>
  )
}

export default App
