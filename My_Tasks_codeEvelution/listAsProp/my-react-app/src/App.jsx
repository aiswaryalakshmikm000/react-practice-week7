import List from './List.jsx'

function App() {

  const fruits = [{id: 1, name: "Apple", calories: 95},
                  {id: 2, name: "Banana", calories: 45},
                  {id: 3, name: "Orange",calories: 105},
                  {id: 4, name: "Grapes",calories: 159},
                  {id: 5, name: "Pineapple", calories: 37}];

  const vegetables = [{id: 6, name: "Carrot", calories: 45},
                      {id: 7, name: "Tomato", calories: 35},
                      {id: 8, name: "Pea",calories: 25},
                      {id: 9, name: "Onion",calories: 69},
                      {id: 10, name: "Potato", calories: 57}];


  return (
    <>
      {fruits.length>0 ? <List items= {fruits} /> : null}
      {vegetables.length >0 && <List items= {vegetables} category= "Vegetables" />}     {/* shorthand without the complete ternary operator */}
    </>
  )

}


export default App
